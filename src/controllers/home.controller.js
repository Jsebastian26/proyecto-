import { getData, saveData, updateStatus, deleteData } from './todo.controller.js';

export async function homeController(){
    const user = JSON.parse(localStorage.getItem("user"))
    if (!user) return;

    const userInfo = document.getElementById("name")
    if (userInfo) userInfo.innerText = `${user.full_name || user.username} [${user.role}]`

    // 1. SEPARACIÓN VISUAL DE ROLES EN LA INTERFAZ
    const todoForm = document.getElementById("todoForm");
    if (user.role === 'user' && todoForm) {
        todoForm.classList.remove("hidden");
        todoForm.classList.add("flex");
    }

    // 2. CAPTURAR FILTROS POR QUERY PARAMS
    const hashIndex = window.location.hash.indexOf('?');
    let statusFilter = null;
    if (hashIndex !== -1) {
        const queryString = window.location.hash.substring(hashIndex);
        const urlParams = new URLSearchParams(queryString);
        statusFilter = urlParams.get('status');
    }

    // Eventos para los botones de filtros rápidos usando Hash
    document.getElementById("filterAll").onclick = () => window.location.hash = "#home";
    document.getElementById("filterInitial").onclick = () => window.location.hash = "#home?status=initial";
    document.getElementById("filterProcess").onclick = () => window.location.hash = "#home?status=process";
    document.getElementById("filterCompleted").onclick = () => window.location.hash = "#home?status=completed";

    const container = document.getElementById("tasksContainer");

    // 3. RENDERIZADO ASÍNCRONO DE LAS TAREAS
    async function renderTodoList() {
        const tasks = await getData(user.id, user.role, statusFilter);
        
        if (tasks.length === 0) {
            container.innerHTML = `<p class="text-gray-500 col-span-full text-center py-6 bg-white rounded-xl border border-dashed border-gray-200">No hay tareas en esta sección.</p>`;
            return;
        }

        container.innerHTML = tasks.map(task => `
            <div class="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex flex-col justify-between hover:shadow-md transition-shadow">
                <div>
                    <div class="flex justify-between items-start gap-2 mb-3">
                        <h4 class="font-bold text-gray-900 leading-tight">${task.title}</h4>
                        <span class="text-xs font-bold px-2 py-0.5 rounded-full ${
                            task.status === 'completed' ? 'bg-green-100 text-green-800' :
                            task.status === 'process' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'
                        }">${task.status}</span>
                    </div>
                    <p class="text-gray-600 text-sm">${task.description}</p>
                </div>
                
                <div class="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                    <button data-id="${task.id}" data-status="${task.status}" class="btn-toggle text-xs bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 rounded-lg font-semibold cursor-pointer">
                        Cambiar Estado
                    </button>
                    
                    ${user.role === 'admin' ? `
                        <button data-id="${task.id}" class="btn-delete text-xs bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg font-semibold cursor-pointer">
                            Eliminar
                        </button>
                    ` : ''}
                </div>
            </div>
        `).join('');

        // Eventos interactivos del CRUD
        document.querySelectorAll('.btn-toggle').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = e.target.dataset.id;
                const currentStatus = e.target.dataset.status;
                await updateStatus(id, currentStatus);
                renderTodoList();
            });
        });

        document.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const id = e.target.dataset.id;
                if (confirm("¿Estás seguro de que deseas eliminar definitivamente esta tarea?")) {
                    await deleteData(id);
                    renderTodoList();
                }
            });
        });
    }

    // Formulario para crear tareas (Petición POST)
    if (todoForm) {
        todoForm.onsubmit = async (e) => {
            e.preventDefault();
            const title = document.getElementById("todoTitle").value;
            const desc = document.getElementById("todoDesc").value;
            
            await saveData(title, desc, user.id);
            todoForm.reset();
            renderTodoList();
        };
    }

    renderTodoList();
}