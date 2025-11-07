// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
// Comando para llenar el formulario completo
Cypress.Commands.add('llenarFormularioRegistro', (usuario) => {
  cy.log('Ingresando datos personales')
  cy.get('[data-cy="input-nombres"]').clear().type(usuario.nombres)
  cy.get('[data-cy="input-apellido"]').clear().type(usuario.apellido)
  cy.get('[data-cy="input-telefono"]').clear().type(usuario.telefono)
  cy.get('[data-cy="input-dni"]').clear().type(usuario.dni)

  cy.log('Seleccionando provincia y localidad')
  cy.get('[data-cy="select-provincia"]').clear().type(usuario.provincia)
  cy.get('ul > li > span').contains(usuario.provincia).click()
  
  cy.get('[data-cy="select-localidad"]').clear().type(usuario.localidad)
  cy.get('ul > li > span').contains(usuario.localidad).click()

  cy.log('Ingresando fecha de nacimiento')
  cy.get('[data-cy="input-fecha-nacimiento"] [data-type="day"]').clear().type(usuario.dia)
  cy.get('[data-cy="input-fecha-nacimiento"] [data-type="month"]').clear().type(usuario.mes)
  cy.get('[data-cy="input-fecha-nacimiento"] [data-type="year"]').clear().type(usuario.anio)

  cy.log('Ingresando email y confirmación')
  cy.get('[data-cy="input-email"]').clear().type(usuario.email)
  cy.get('[data-cy="input-confirmar-email"]').clear().type(usuario.confirmEmail || usuario.email)

  cy.log('Ingresando contraseña y confirmación')
  cy.get('[data-cy="input-password"]').clear().type(usuario.password)
  cy.get('[data-cy="input-repetir-password"]').clear().type(usuario.confirmPassword || usuario.password)
})

// Comando para llenar solo datos personales
Cypress.Commands.add('llenarDatosPersonales', (datos) => {
  cy.get('[data-cy="input-nombres"]').clear().type(datos.nombres)
  cy.get('[data-cy="input-apellido"]').clear().type(datos.apellido)
  cy.get('[data-cy="input-telefono"]').clear().type(datos.telefono)
  cy.get('[data-cy="input-dni"]').clear().type(datos.dni)
})

// Comando para seleccionar ubicación
Cypress.Commands.add('seleccionarUbicacion', (provincia, localidad) => {
  cy.get('[data-cy="select-provincia"]').clear().type(provincia)
  cy.get('ul > li > span').contains(provincia).click()
  
  cy.get('[data-cy="select-localidad"]').clear().type(localidad)
  cy.get('ul > li > span').contains(localidad).click()
})

// Comando para llenar fecha de nacimiento
Cypress.Commands.add('llenarFechaNacimiento', (dia, mes, anio) => {
  cy.get('[data-cy="input-fecha-nacimiento"] [data-type="day"]').clear().type(dia)
  cy.get('[data-cy="input-fecha-nacimiento"] [data-type="month"]').clear().type(mes)
  cy.get('[data-cy="input-fecha-nacimiento"] [data-type="year"]').clear().type(anio)
})

// Comando para llenar credenciales
Cypress.Commands.add('llenarCredenciales', (email, password, confirmarEmail = email, confirmarPassword = password) => {
  cy.get('[data-cy="input-email"]').clear().type(email)
  cy.get('[data-cy="input-confirmar-email"]').clear().type(confirmarEmail)
  cy.get('[data-cy="input-password"]').clear().type(password)
  cy.get('[data-cy="input-repetir-password"]').clear().type(confirmarPassword)
})

// Comando para enviar formulario de registro
Cypress.Commands.add('submitRegistro', () => {
  cy.intercept('POST', '**/auth/register**').as('registroRequest')
  cy.get('[data-cy="btn-registrarse"]').click()
  cy.wait('@registroRequest')
})
Cypress.Commands.add('verificarRegistroExitoso', () => {
  cy.url().should('not.include', '/auth/registerUser')
  cy.contains('Registro exitoso').should('be.visible')
})
Cypress.Commands.add('verificarMensajeError', (mensajeRegex) => {
  cy.get('.error-message').should('be.visible').and('contain.text', mensajeRegex)
})                      
// Comando para enviar formulario de registro
Cypress.Commands.add('submitRegistro', () => {
  cy.intercept('POST', '**/auth/register**').as('registroRequest')
  cy.get('[data-cy="btn-registrarse"]').click()
  cy.wait('@registroRequest')
})
Cypress.Commands.add('verificarRegistroExitoso', () => {
  cy.url().should('not.include', '/auth/registerUser')
  cy.contains('Registro exitoso').should('be.visible')
})
Cypress.Commands.add('verificarMensajeError', (mensajeRegex) => {
  cy.get('.error-message').should('be.visible').and('contain.text', mensajeRegex)
})
// Comando para enviar formulario de registro
Cypress.Commands.add('submitRegistro', () => {
  cy.intercept('POST', '**/auth/register**').as('registroRequest')
    cy.get('[data-cy="btn-registrarse"]').click()
    cy.wait('@registroRequest')
    })  

Cypress.Commands.add('verificarRegistroExitoso', () => {

    cy.url().should('not.include', '/auth/registerUser')
    cy.contains('Registro exitoso').should('be.visible')
    })

Cypress.Commands.add('verificarMensajeError', (mensajeRegex) => {
    cy.get('.error-message').should('be.visible').and('contain.text', mensajeRegex)
    })

