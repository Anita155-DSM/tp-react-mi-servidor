let items = [
    { id: 1, nombre: 'Elemento 1' },
    { id: 2, nombre: 'Elemento 2' }
];

export const obtenerItems = (req, res) => {
    res.status(200).json(items);
};

export const obtenerItemPorId = (req, res) => {
    const id = parseInt(req.params.id);
    const item = items.find(i => i.id === id);

    if (!item) {
        return res.status(404).json({ mensaje: 'Elemento no encontrado' });
    }
    res.status(200).json(item);
};

export const crearItem = (req, res) => {
    const nuevoItem = {
        id: items.length > 0 ? items[items.length - 1].id + 1 : 1,
        nombre: req.body.nombre
    };
    
    items.push(nuevoItem);
    res.status(201).json(nuevoItem);
};

export const actualizarItem = (req, res) => {
    const id = parseInt(req.params.id);
    const index = items.findIndex(i => i.id === id);

    if (index === -1) {
        return res.status(404).json({ mensaje: 'Elemento no encontrado' });
    }

    items[index].nombre = req.body.nombre;
    res.status(200).json(items[index]);
};

export const eliminarItem = (req, res) => {
    const id = parseInt(req.params.id);
    const index = items.findIndex(i => i.id === id);

    if (index === -1) {
        return res.status(404).json({ mensaje: 'Elemento no encontrado' });
    }

    const itemEliminado = items.splice(index, 1);
    res.status(200).json({ mensaje: 'Elemento eliminado', item: itemEliminado });
};