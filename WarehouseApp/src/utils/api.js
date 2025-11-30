import { supabase } from '../config/supabase';



// GET - Obtener todas las categorías lo que hace es seleccionar todos los registros de la tabla categorias ordenados por fecha de creacion 
export const getCategorias = async () => {
    try {
        const { data, error } = await supabase
            .from('categorias')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data;
    } catch (error) {
        console.error('Error al obtener categorías:', error);
        throw error;
    }
};

// POST - Crear nueva categoría lo que hace es insertar un nuevo registro en la tabla categorias para que pueda ser utilizado en el formulario de creacion de productos
export const crearCategoria = async (nombre, descripcion) => {
    try {
        const { data, error } = await supabase
            .from('categorias')
            .insert([{ nombre, descripcion }])
            .select(); //este select es para que pueda obtener el id de la categoria que se acaba de crear

        if (error) throw error;
        return data[0];
    } catch (error) {
        console.error('Error al crear categoría:', error);
        throw error;
    }
};

// PUT - Actualizar categoría lo que hace es actualizar un registro en la tabla categorias
export const actualizarCategoria = async (id, nombre, descripcion) => {
    try {
        const { data, error } = await supabase
            .from('categorias')
            .update({ nombre, descripcion })
            .eq('id', id)
            .select();

        if (error) throw error;
        return data[0];
    } catch (error) {
        console.error('Error al actualizar categoría:', error);
        throw error;
    }
};

// DELETE - Eliminar categoría
export const eliminarCategoria = async (id) => {
    try {
        const { error } = await supabase
            .from('categorias')
            .delete() //este delete es para eliminar un registro en la tabla categorias 
            .eq('id', id); //este eq es para que pueda eliminar el registro que tenga el id que le pasamos

        if (error) throw error;
    } catch (error) {
        console.error('Error al eliminar categoría:', error);
        throw error;
    }
};

// ========== PRODUCTOS ==========

// GET - Obtener todos los productos con su categoría
export const getProductos = async () => {
    try {
        const { data, error } = await supabase
            .from('productos')
            .select(`
        *,
        categorias (
          id,
          nombre
        )
      `)
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data;
    } catch (error) {
        console.error('Error al obtener productos:', error);
        throw error;
    }
};

// GET - Obtener productos de una categoría específica (relación 1-muchos)
export const getProductosPorCategoria = async (categoriaId) => {
    try {
        const { data, error } = await supabase
            .from('productos')
            .select('*')
            .eq('categoria_id', categoriaId);

        if (error) throw error;
        return data;
    } catch (error) {
        console.error('Error al obtener productos por categoría:', error);
        throw error;
    }
};

// POST - Crear producto
export const crearProducto = async (producto) => {
    try {
        const { data, error } = await supabase //AWAIT es para esperar a que la sentencia se resuelva
            .from('productos')
            .insert([producto])
            .select();

        if (error) throw error;
        return data[0]; //data[0] es para obtener el primer registro de la tabla productos
    } catch (error) {
        console.error('Error al crear producto:', error);
        throw error;
    }
};

// PUT - Actualizar producto
export const actualizarProducto = async (id, producto) => {
    try {
        const { data, error } = await supabase
            .from('productos')
            .update(producto)
            .eq('id', id)
            .select();

        if (error) throw error;
        return data[0];
    } catch (error) {
        console.error('Error al actualizar producto:', error);
        throw error;
    }
};

// DELETE - Eliminar producto
export const eliminarProducto = async (id) => {
    try {
        const { error } = await supabase
            .from('productos')
            .delete()
            .eq('id', id);

        if (error) throw error;
    } catch (error) {
        console.error('Error al eliminar producto:', error);
        throw error;
    }
};
