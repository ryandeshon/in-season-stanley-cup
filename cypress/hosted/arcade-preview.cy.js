function resetPreview() {
  cy.document().then((previousDocument) => {
    cy.contains('button', 'Reset').click();
    cy.document().should((currentDocument) => {
      expect(
        currentDocument === previousDocument,
        'new document after Reset'
      ).to.equal(false);
    });
  });
  cy.contains('DESIGN PREVIEW · SAMPLE DATA').should('be.visible');
}

function selectPreview(index, value) {
  cy.document().then((previousDocument) => {
    cy.get('.preview-controls select').eq(index).select(value);
    cy.document().should((currentDocument) => {
      expect(
        currentDocument === previousDocument,
        'new document after selection'
      ).to.equal(false);
    });
  });
  cy.get('.preview-controls select').eq(index).should('have.value', value);
}

describe('Hosted arcade preview isolation', () => {
  it('runs the production build with browser fixtures, reloads owner choices and rejects real writes', () => {
    cy.intercept('https://fonts.cdnfonts.com/**', {
      headers: { 'content-type': 'text/css' },
      body: '',
    });
    cy.intercept('https://fonts.googleapis.com/**', {
      headers: { 'content-type': 'text/css' },
      body: '',
    });
    cy.intercept({ url: /^https?:/ }, (req) => {
      const url = new URL(req.url);
      const origin = new URL(Cypress.config('baseUrl')).origin;
      if (
        url.origin !== origin &&
        !['fonts.cdnfonts.com', 'fonts.googleapis.com'].includes(url.hostname)
      ) {
        throw Error(`Unexpected external request: ${url.hostname}`);
      }
    });
    cy.intercept(
      {
        method: 'GET',
        hostname: /(^|\.)gvt1\.com$/,
        pathname: /^\/edgedl\/chrome\/dict\/[a-zA-Z0-9_-]+\.bdic$/,
      },
      { statusCode: 204, body: '' }
    );
    cy.intercept('GET', 'https://assets.nhle.com/logos/**', {
      headers: { 'content-type': 'image/svg+xml' },
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"/>',
    });
    cy.visit('/', {
      onBeforeLoad(win) {
        win.localStorage.setItem('selectedSeason', 'season2');
      },
    });
    cy.contains('DESIGN PREVIEW · SAMPLE DATA').should('be.visible');
    resetPreview();
    cy.get('[data-test="arcade-arena"]').should('be.visible');
    cy.get('.hud-score strong').should('contain', '2').and('contain', '1');
    cy.contains('button', 'BOS goal').click();
    cy.get('.hud-score strong').should('contain', '3');
    selectPreview(0, 'Boz');
    cy.get('.fighter.left').should('contain', 'Boz');
    cy.get('.preview-controls select').first().should('have.value', 'Boz');
    selectPreview(1, 'Terry');
    cy.get('.fighter.left').should('contain', 'Boz');
    cy.get('.fighter.right').should('contain', 'Terry');
    selectPreview(2, '2');
    cy.get('.fighter.left').should('contain', 'Boz');
    cy.get('[data-test="streak-fire"]').should('not.exist');
    selectPreview(2, '3');
    cy.get('.fighter.left [data-test="streak-fire"]').should(
      'have.attr',
      'data-player',
      'Boz'
    );
    cy.get('.fighter.right [data-test="streak-fire"]').should('not.exist');
    [390, 768, 1280].forEach((width) => {
      cy.viewport(width, 900);
      cy.get('.arena-vs').should(($vs) => {
        const vs = $vs[0].getBoundingClientRect();
        const stage = $vs[0].closest('.fighters');
        const left = stage
          .querySelector('.fighter.left .streak-fire')
          .getBoundingClientRect();
        const right = stage
          .querySelector('.fighter.right .portrait-button')
          .getBoundingClientRect();
        expect(left.right, `fire stays left of VS at ${width}px`).to.be.at.most(
          vs.left
        );
        expect(
          right.left,
          `portrait stays right of VS at ${width}px`
        ).to.be.at.least(vs.right);
      });
      cy.get('.arena-controls').should(($controls) => {
        const style = getComputedStyle($controls[0]);
        expect(style.paddingBottom).to.equal(style.paddingTop);
        expect(style.paddingBottom).to.equal(style.paddingLeft);
      });
    });
    cy.viewport(390, 844);
    cy.get('.fighter.left [data-test="streak-fire"]').should('be.visible');
    cy.visit('/standings');
    cy.get('.standing-identity [data-test="streak-fire"]').should(
      'have.attr',
      'data-player',
      'Boz'
    );
    cy.visit('/player/Boz');
    cy.get('.dossier-card [data-test="streak-fire"]').should(
      'have.attr',
      'data-player',
      'Boz'
    );
    cy.visit('/');
    cy.viewport(1280, 900);
    cy.contains('button', 'Shutout final').click();
    // Flawless follows Finish Him, the finishing attack, and Fatality.
    cy.get('[data-test="fatality-overlay"]', { timeout: 10000 }).should(
      'be.visible'
    );
    cy.get('[data-test="flawless-victory"]', { timeout: 10000 }).should(
      'be.visible'
    );
    cy.get('.victory-heading').should('contain', 'Boz');
    cy.get('[data-test="navigation-menu"]').click();
    cy.get('[data-test="navigation-menu"]').should(
      'have.attr',
      'aria-expanded',
      'true'
    );
    cy.contains('.v-overlay--active .v-list-item', 'Story')
      .should('be.visible')
      .click();
    cy.get('.story-console').should('be.visible');
    cy.location('pathname').should('eq', '/story');
    cy.reload();
    cy.get('.story-console').should('be.visible');
    cy.location('pathname').should('eq', '/story');
    cy.window().then(async (win) => {
      const unknown = await win.fetch('/__arcade-preview/api/not-a-fixture');
      expect(unknown.status).to.eq(404);
      const write = await win.fetch('/__arcade-preview/api/draft/pick', {
        method: 'POST',
        body: '{}',
      });
      expect(write.status).to.eq(405);
    });
    resetPreview();
    cy.contains('a', 'Skip to the arena').click();
    cy.get('.fighter.left').should('contain', 'Ryan');
    cy.get('.hud-score strong').should('contain', '2');
  });
  it('previews off days, empty schedules, and pregame, then restores live play', () => {
    cy.visit('/');
    resetPreview();
    cy.contains('button', 'Off day').click();
    cy.contains('is not Defending the Championship Today').should('be.visible');
    cy.get('[data-test="arcade-arena"]').should('not.exist');
    cy.get('[data-test="whats-next-row"]').should('have.length.greaterThan', 0);
    cy.contains('button', 'Off day').should(
      'have.attr',
      'aria-pressed',
      'true'
    );
    cy.reload();
    cy.contains('is not Defending the Championship Today').should('be.visible');
    cy.contains('button', 'No upcoming games').click();
    cy.get('[data-test="whats-next-empty"]').should('be.visible');
    cy.get('[data-test="whats-next-row"]').should('not.exist');
    cy.contains('button', 'Pregame').click();
    cy.get('[data-test="arcade-arena"]').should('be.visible');
    cy.get('.hud-score strong').should('have.text', '0:0');
    cy.contains('button', 'Go live').click();
    cy.get('.hud-score strong').should('contain', '2').and('contain', '1');
    cy.contains('button', 'Live game').should(
      'have.attr',
      'aria-pressed',
      'true'
    );
    resetPreview();
  });
});
