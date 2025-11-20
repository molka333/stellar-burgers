describe('Burger Constructor', () => {
  beforeEach(() => {
    cy.intercept('GET', 'https://norma.education-services.ru/api/ingredients', {
      fixture: 'ingredients.json'
    }).as('getIngredients');
    cy.intercept('POST', 'https://norma.education-services.ru/api/orders', {
      fixture: 'order.json'
    }).as('createOrder');
    cy.intercept('GET', 'https://norma.education-services.ru/api/auth/user', {
      fixture: 'user.json'
    }).as('getUser');

    window.localStorage.setItem('refreshToken', 'test-refresh-token');

    cy.visit('http://localhost:4000/');
    cy.wait('@getIngredients');
  });

  afterEach(() => {
    cy.clearLocalStorage();
    cy.clearCookies();
  });

  it('отображаются все ингридиенты', () => {
    cy.get('[data-testid=ingredient-item]').should('have.length.at.least', 4);
  });

  it('добавить булку в конструктор', () => {
    cy.get('[data-testid="add-ingredient-button-bun"]')
      .find('button')
      .first()
      .click();

    cy.get('[data-testid="constructor-bun-top"]').should(
      'contain',
      'Краторная булка N-200i (верх)'
    );

    cy.get('[data-testid="constructor-bun-bottom"]').should(
      'contain',
      'Краторная булка N-200i (низ)'
    );
  });

  it('добавить начинки в конструктор', () => {
    cy.get('[data-testid="add-ingredient-button-main"]')
      .find('button')
      .first()
      .click();

    cy.get('[data-testid="constructor-main"]').should(
      'contain',
      'Биокотлета из марсианской Магнолии'
    );
  });

  it('открытие модального окна и закрытие по кнопке', () => {
    cy.get('[data-testid="ingredient-bun"]').first().click();
    cy.get('[data-testid="modal"]').should('be.visible');
    cy.get('[data-testid="modal"]').should('contain', 'Краторная булка N-200i');
    cy.get('[data-testid="modal-content"]').should('be.visible');
    cy.get('[data-testid="close-modal"]').click();
    cy.get('[data-testid="modal"]').should('not.exist');
  });

  it('открытие модального окна и закрытие по оверлею', () => {
    cy.get('[data-testid="ingredient-bun"]').first().click();
    cy.get('[data-testid="modal"]').should('be.visible');
    cy.get('[data-testid="modal"]').should('contain', 'Краторная булка N-200i');
    cy.get('[data-testid="modal-content"]').should('be.visible');
    cy.get('[data-testid="modal-overlay"]').click({ force: true });
    cy.get('[data-testid="modal"]').should('not.exist');
  });

  it('добавить булку в конструктор', () => {
    cy.get('[data-testid="add-ingredient-button-bun"]')
      .find('button')
      .first()
      .click();

    cy.get('[data-testid="container-create-order-button"]')
      .find('button')
      .first()
      .click();

    cy.get('[data-testid="modal"]').should('be.visible');
    cy.get('[data-testid="indeficator-order"]').should('contain', '12345');

    cy.get('[data-testid="close-modal"]').click();

    cy.get('[data-testid="constructor-bun-top"]').should('not.exist');
    cy.get('[data-testid="constructor-bun-bottom"]').should('not.exist');
    cy.get('[data-testid="constructor-main"]').should('not.exist');

    cy.contains('Выберите булки').should('be.visible');
    cy.contains('Выберите начинку').should('be.visible');
  });
});
