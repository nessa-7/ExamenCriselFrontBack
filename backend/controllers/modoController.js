const modoService = require('../services/modoService');

const modoController = {
    async getModos(req, res){
        const modos =  await modoService.traermodos();
        res.json(modos);
    },
    async createModo(req, res){
        const nuevo = req.body;
        const nuevoModo = await modoService.guardarModos(nuevo);
        res.json({mensaje: "Modo creado", modos: nuevoModo});
    },
    async deleteModo(req, res){
        const num_pago = req.params.num_pago;
        await modoService.eliminarModo(num_pago);
        res.json({ message: 'Modo eliminado' });
    }
}

module.exports = modoController;