import express from 'express';

import { 
    obtenerItems, 
    obtenerItemPorId, 
    crearItem, 
    actualizarItem, 
    eliminarItem 
} from '../controllers/itemController.js';

const router = express.Router();

router.get('/', obtenerItems);
router.get('/:id', obtenerItemPorId);
router.post('/', crearItem);
router.put('/:id', actualizarItem);
router.delete('/:id', eliminarItem);

export default router;