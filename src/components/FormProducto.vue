<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const nombre = ref('')
const precio = ref(0)
const router = useRouter()
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const enviarDatos = async () => {
  if (!nombre.value.trim() || precio.value <= 0) {
    alert('Completa un nombre y un precio mayor a 0.')
    return
  }

  const producto = {
    nombre: nombre.value.trim(),
    precio: precio.value,
  }

  try {
    const res = await fetch(`${API_BASE_URL}/productos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(producto),
    })

    if (!res.ok) {
      const payload = await res.json().catch(() => ({}))
      const detail = payload?.detail || `Error HTTP ${res.status}`
      throw new Error(detail)
    }

    alert('Producto guardado correctamente.')
    nombre.value = ''
    precio.value = 0
    router.push('/')
  } catch (error) {
    console.error('Error al guardar:', error)
    alert(`No se pudo guardar el producto: ${error.message || 'Error desconocido'}`)
  }
}
</script>

<template>
  <div class="form-card">
    <h3>Registrar producto</h3>
    <input v-model="nombre" placeholder="Nombre del producto" />
    <input v-model.number="precio" type="number" placeholder="Precio" />
    <button @click="enviarDatos">Guardar</button>
  </div>
</template>

<style scoped>
.form-card {
  font-family: Arial, Helvetica, sans-serif;
}
</style>
