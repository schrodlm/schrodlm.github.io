// The flashcards repository, reached from the browser through GitHub's API with my access token.
// The site has no server, so this is the only way the page can read the cards or keep a result.

const REPOSITORY = 'schrodlm/flashcards';
const API = `https://api.github.com/repos/${REPOSITORY}`;

export class TokenRejected extends Error {}
export class RepositoryHidden extends Error {}
export class Offline extends Error {}

export interface RepositoryFile {
  path: string;
  // Git's hash of the content: the same hash always means the same content.
  sha: string;
}

function toBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

export class Repository {
  readonly #token: string;

  constructor(token: string) {
    this.#token = token;
  }

  async #request(path: string, init: RequestInit = {}, accept = 'application/vnd.github+json'): Promise<Response> {
    let response: Response;
    try {
      response = await fetch(`${API}${path}`, {
        ...init,
        // GitHub lets a browser reuse an answer for a minute; a listing that old misses the session just written.
        cache: 'no-store',
        headers: { Accept: accept, Authorization: `Bearer ${this.#token}`, 'X-GitHub-Api-Version': '2022-11-28' },
      });
    } catch {
      throw new Offline('GitHub could not be reached');
    }
    if (response.status === 401) throw new TokenRejected('GitHub does not accept the token');
    // GitHub answers 404 for a private repository the token cannot see.
    if (response.status === 404 && path === '') throw new RepositoryHidden('the token cannot see the repository');
    return response;
  }

  /** Fails unless the token can see the repository. */
  async check(): Promise<void> {
    const response = await this.#request('');
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  }

  /** Every file in the repository. An empty repository has none. */
  async files(): Promise<RepositoryFile[]> {
    const response = await this.#request('/git/trees/HEAD?recursive=1');
    // 409 is GitHub's answer for a repository without a single commit, 404 for one without the branch.
    if (response.status === 409 || response.status === 404) return [];
    if (!response.ok) throw new Error(`GitHub answered ${response.status} when listing the files`);
    const body = (await response.json()) as { tree: { path: string; sha: string; type: string }[] };
    return body.tree.filter((entry) => entry.type === 'blob').map((entry) => ({ path: entry.path, sha: entry.sha }));
  }

  async #blob(sha: string): Promise<Response> {
    const response = await this.#request(`/git/blobs/${sha}`, {}, 'application/vnd.github.raw+json');
    if (!response.ok) throw new Error(`GitHub answered ${response.status} when reading a file`);
    return response;
  }

  async text(sha: string): Promise<string> {
    return (await this.#blob(sha)).text();
  }

  async image(sha: string): Promise<Blob> {
    return (await this.#blob(sha)).blob();
  }

  /**
   * Adds a file that does not exist yet. Adding the same path twice is not an error: a session
   * whose first answer was lost on the way back is simply sent again.
   */
  async add(path: string, content: string, message: string): Promise<void> {
    const response = await this.#request(`/contents/${path}`, {
      method: 'PUT',
      body: JSON.stringify({ message, content: toBase64(content) }),
    });
    const alreadyThere = response.status === 422;
    if (!response.ok && !alreadyThere) throw new Error(`GitHub answered ${response.status} when writing ${path}`);
  }
}
