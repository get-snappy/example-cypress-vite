import { serializeDom } from '@get-snappy/dom-serialize';

export interface SnappyCommandOptions {
  dimensions?: Array<{ width: number; height: number }>;
  playwright_options?: Record<string, unknown>;
}

declare global {
  namespace Cypress {
    interface Chainable {
      snap(name: string, options?: SnappyCommandOptions): Chainable<void>;
    }
  }
}

Cypress.Commands.add('snap', (name: string, options: SnappyCommandOptions = {}) => {
  cy.document().then((doc) => {
    const html = serializeDom({ root: doc });
    const id = crypto.randomUUID();
    const serverUrl = (Cypress.env('GET_SNAPPY_SERVER_URL') || 'http://localhost:4050').replace(
      /\/+$/,
      '',
    );

    return cy.request({
      method: 'POST',
      url: `${serverUrl}/snappy-api/snapshot/${encodeURIComponent(id)}`,
      body: {
        name,
        html,
        options: {
          name,
          dimensions: options.dimensions ?? [{ width: 1280, height: 720 }],
        },
        playwright_options: {
          full_page: true,
          ...(options.playwright_options ?? {}),
        },
      },
    });
  });
});
