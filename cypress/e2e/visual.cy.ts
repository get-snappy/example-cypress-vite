describe('Checkout visual regression', () => {
  it('captures checkout summary across desktop and mobile viewports', () => {
    cy.visit('/');
    cy.contains('h1', 'Checkout Summary').should('be.visible');

    cy.snap('Checkout - Responsive', {
      dimensions: [
        { width: 1280, height: 720 },
        { width: 375, height: 812 },
      ],
    });
  });

  it('captures applied promo code in dark mode', () => {
    cy.visit('/');
    cy.get('input[aria-label="Promo code"]').type('SNAPPY20');
    cy.contains('button', 'Apply').click();
    cy.contains('Promo (SNAPPY20)').should('be.visible');

    cy.snap('Checkout - Promo Applied Dark', {
      dimensions: [{ width: 1280, height: 720 }],
      playwright_options: { dark_mode: true },
    });
  });
});
