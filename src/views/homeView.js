export default function homeView(){
    return `
    <div class="p-6 max-w-6xl mx-auto">
        <h1 class="text-3xl font-bold mb-2">Panel de Tareas</h1>
        <p class="text-gray-600 mb-6 font-medium">Bienvenido, <span id="name" class="text-indigo-600 font-bold"></span></p>

        <form id="todoForm" class="hidden bg-white p-5 rounded-xl shadow mb-6 border border-gray-100 flex-col gap-3">
            <h3 class="font-bold text-gray-700">Crear Nueva Tarea</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input type="text" id="todoTitle" placeholder="Título de la tarea" class="border p-2 rounded-lg bg-gray-50 focus:outline-indigo-500" required>
                <input type="text" id="todoDesc" placeholder="Descripción de la tarea" class="border p-2 rounded-lg bg-gray-50 focus:outline-indigo-500" required>
            </div>
            <button type="submit" class="bg-indigo-600 text-white p-2 rounded-lg font-bold hover:bg-indigo-700 cursor-pointer w-full md:w-48">
                Guardar Tarea
            </button>
        </form>

        <div class="bg-slate-100 p-4 rounded-xl mb-6 flex flex-wrap gap-2 items-center text-sm">
            <span class="font-bold text-gray-700 mr-2">taks :</span>
            <button id="filterAll" class="bg-white px-3 py-1.5 rounded-lg shadow-sm hover:bg-gray-50 cursor-pointer font-medium">Todas</button>
            <button id="filterInitial" class="bg-white px-3 py-1.5 rounded-lg shadow-sm hover:bg-blue-50 text-blue-600 font-medium cursor-pointer">Initial</button>
            <button id="filterProcess" class="bg-white px-3 py-1.5 rounded-lg shadow-sm hover:bg-yellow-50 text-yellow-600 font-medium cursor-pointer">Process</button>
            <button id="filterCompleted" class="bg-white px-3 py-1.5 rounded-lg shadow-sm hover:bg-green-50 text-green-600 font-medium cursor-pointer">Completed</button>
        </div>

        <div id="tasksContainer" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <p class="text-gray-500 col-span-full">Cargando tus tareas asíncronas de la API...</p>
        </div>
    </div>
    `;
}