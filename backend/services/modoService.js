const {PrismaClient} = require('@prisma/client');
const prisma = new PrismaClient();

const modoService = {
    async traermodos(){
        return await prisma.MODO_PAGO.findMany();
    },
    async guardarModos(data){
        return await prisma.MODO_PAGO.create({data})
    },
    async eliminarModo(num_pago){
        return await prisma.MODO_PAGO.delete({
            where: {num_pago: Number(num_pago)}
        });
    }
}

module.exports = modoService;