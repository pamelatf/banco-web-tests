describe('Transferências', () => {
    beforeEach(() => {
        cy.visit('/')
        cy.fazerLoginComCredenciaisValidas()

    })
    it('Deve transferir quando informar dados e valor válidos ', () => {
        cy.realizarTransferencia('Maria', 'João', '1269.48')
        cy.verificarMensagemNoToast('Transferência realizada!')
    })
    it('Deve apresentar erro quando tentar transferir mais que 5 mil sem informar token', () => {
        cy.realizarTransferencia('Maria', 'João', '5999.99')
        cy.verificarMensagemNoToast('Autenticação necessária para transferências acima de R$5.000,00.')
    })
})