// SECCIÓN 1: PRUEBAS SOLICITADAS EN LA GUÍA DEL SENA
describe('EJERCICIOS DE LA GUÍA - PROFESOR CÉSAR MARINO', () => {

  it('Ejercicio 1: Validar texto existente (Pass)', () => {
    cy.visit('https://example.cypress.io')
    cy.contains('Kitchen Sink').should('be.visible')
  })

  it('Ejercicio 2: Validar texto incorrecto (Fail para Screenshot)', () => {
    cy.visit('https://example.cypress.io')
    // Este fallará a propósito para generar la captura de pantalla
    cy.contains('Texto que no existe en la pagina')
  })
})

// SECCIÓN 2: PRUEBAS ADICIONALES PERSONALIZADAS
describe('MIS PRUEBAS ADICIONALES - INTERACCIÓN AVANZADA', () => {

  beforeEach(() => {
    // Esto se ejecuta antes de cada prueba de este bloque
    cy.visit('https://example.cypress.io')
  })

  it('Prueba 3: Navegación a comandos de consulta (Querying)', () => {
    cy.contains('get').click()
    cy.url().should('include', '/commands/querying')
    cy.get('h1').should('contain', 'Querying')
  })

  it('Prueba 4: Interacción con el teclado (Type)', () => {
    cy.visit('https://example.cypress.io/commands/actions')
    cy.get('.action-email')
      .type('aprendiz.sena@correo.edu.co')
      .should('have.value', 'aprendiz.sena@correo.edu.co')
  })

  it('Prueba 5: Verificación de utilidades (Título de página)', () => {
    cy.title().should('eq', 'Cypress.io: Kitchen Sink')
  })
})