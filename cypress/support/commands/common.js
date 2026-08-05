Cypress.Commands.add('verificarMensagemNoToast', mensagem => {
    cy.get('.toast').should('have.text', mensagem)

})

Cypress.Commands.add('selecionarOpcaoCombobox', (labelDoCampo, opcao) => {
    cy.get(`label[for="${labelDoCampo}"]`).parent().as(`${labelDoCampo}`)
        cy.get(`@${labelDoCampo}`).click()
        cy.get(`@${labelDoCampo}`).contains(opcao).click()

    })