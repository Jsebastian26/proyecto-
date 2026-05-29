export async function loginController(){
    const form = document.getElementById("loginForm");
    if (!form) return;

    form.addEventListener("submit", async (event)=>{
        event.preventDefault()

        // El .trim() elimina espacios en blanco fantasmas al inicio o final
        const username = document.getElementById("username").value.trim()
        const password = document.getElementById("password").value.trim()

        if (!username || !password){
            alert("¡Todos los campos son obligatorios!")
            return
        }

        const userData = await loginFunction(username, password)
        console.log("Datos recibidos del servidor:", userData);
        
        // CORRECCIÓN ESTRICTA: json-server siempre devuelve un arreglo []. 
        // Si tiene datos, su longitud (.length) es mayor a 0.
        if (userData && userData.length > 0) {
            localStorage.setItem("user", JSON.stringify(userData[0]))
            
            // Forzamos el cambio de Hash de forma limpia para que main.js lo procese
            window.location.hash = "#home"
        } else {
            alert("¡Usuario o contraseña incorrectos!");
        }
    })
}

async function loginFunction(username, password){
    try {
        const response = await fetch(`http://localhost:3000/users?username=${username}&password=${password}`)
        const data = await response.json()
        return data
    } catch (error) {
        console.error("Error en la conexión con json-server:", error)
        return [];
    }
}