const API_URL = 'http://localhost:3000/todo_list';

// GET: Obtener tareas aplicando filtros de rol y Query Params
export async function getData(userId, role, statusFilter) {
    let url = `${API_URL}?`;
    
    if (role === 'User') {
        url += `id_user=${userId}&`;
    }
    
    if (statusFilter) {
        url += `status=${statusFilter}&`;
    }

    try {
        const response = await fetch(url);
        return await response.json();
    } catch (error) {
        console.error("Error en Fetch GET:", error);
        return [];
    }
}

// POST: Guardar una nueva tarea vinculando el id del usuario logueado
export async function saveData(title, description, userId) {
    const newTask = {
        id_user: userId,
        title: title,
        description: description,
        status: "initial"
    };

    try {
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTask)
        });
    } catch (error) {
        console.error("Error en Fetch POST:", error);
    }
}

// PATCH: Actualizar cíclicamente los estados requeridos
export async function updateStatus(id, currentStatus) {
    let nextStatus = "initial";
    if (currentStatus === "initial") nextStatus = "process";
    else if (currentStatus === "process") nextStatus = "completed";

    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: nextStatus })
        });
    } catch (error) {
        console.error("Error en Fetch PATCH:", error);
    }
}

// DELETE: Remover permanentemente la tarea
export async function deleteData(id) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
    } catch (error) {
        console.error("Error en Fetch DELETE:", error);
    }
}