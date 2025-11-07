describe('Formulario de Registro', () => {
  beforeEach(() => {
    cy.visit('https://ticketazo.com.ar/auth/registerUser')
  })

  it('llenarFormularioRegistro', () => {
    const usuario = {
      nombres: 'Juan',
      apellido: 'Pérez',
      telefono: '3511234567',
      dni: '20268800',
      provincia: 'Córdoba',
      localidad: 'Córdoba',
      dia: '15',
      mes: '08',
      anio: '1995',
      email: 'juan.perez90@example.com',
      password: 'P@ssw0rd123'
    }

    // ✨ Una sola línea para llenar todo el formulario
    cy.llenarFormularioRegistro(usuario)
    cy.submitRegistro()
    cy.verificarRegistroExitoso()
  })

  it('Muestra error cuando el email ya está registrado', () => {
    const usuario = {
      nombres: 'María',
      apellido: 'González',
      telefono: '3512345678',
      dni: '30456789',
      provincia: 'Córdoba',
      localidad: 'Córdoba',
      dia: '20',
      mes: '05',
      año: '1990',
      email: 'usuario.existente@ticketazo.com.ar',
      password: 'P@ssw0rd456'
    }

    cy.llenarFormularioRegistro(usuario)
    cy.submitRegistro()
    cy.verificarMensajeError(/email.*ya.*registrado/i)
    cy.url().should('include', '/auth/registerUser')
  })

  it('Muestra error cuando los emails no coinciden', () => {
    cy.llenarDatosPersonales({
      nombres: 'Pedro',
      apellido: 'López',
      telefono: '3513456789',
      dni: '25678901'
    })
    
    cy.seleccionarUbicacion('Córdoba', 'Córdoba')
    cy.llenarFechaNacimiento('10', '03', '1988')
    
    // Emails diferentes para probar validación
    cy.llenarCredenciales(
      'pedro@example.com',
      'P@ssw0rd123',
      'pedro.lopez@example.com', // Email diferente
      'P@ssw0rd123'
    )
    
    cy.submitRegistro(false) // No esperar respuesta del servidor
    cy.verificarMensajeError(/no coinciden/i)
  })

  it('Muestra error cuando las contraseñas no coinciden', () => {
    cy.llenarDatosPersonales({
      nombres: 'Ana',
      apellido: 'Martínez',
      telefono: '3514567890',
      dni: '28901234'
    })
    
    cy.seleccionarUbicacion('Córdoba', 'Córdoba')
    cy.llenarFechaNacimiento('25', '12', '1992')
    
    // Contraseñas diferentes
    cy.llenarCredenciales(
      'ana@example.com',
      'P@ssw0rd123',
      'ana@example.com',
      'P@ssw0rd456' // Contraseña diferente
    )
    
    cy.submitRegistro(false)
    cy.verificarMensajeError(/contraseña.*no coinciden/i)
  })

  it('Muestra errores cuando los campos están vacíos', () => {
    cy.submitRegistro(false)
    cy.url().should('include', '/auth/registerUser')
  })
})