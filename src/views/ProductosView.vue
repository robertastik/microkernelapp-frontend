<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

type Producto = {
  id: number
  nombre: string
  precio: number
}

const lista = ref<Producto[]>([])
const loading = ref(false)
const errorMsg = ref('')
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

onMounted(async () => {
  loading.value = true
  errorMsg.value = ''
  try {
    const res = await fetch(`${API_BASE_URL}/productos`)
    if (!res.ok) {
      const payload = await res.json().catch(() => ({}))
      const detail = payload?.detail || `Error HTTP ${res.status}`
      throw new Error(detail)
    }
    lista.value = await res.json()
  } catch (error) {
    console.error('Error al cargar productos:', error)
    errorMsg.value = error instanceof Error ? error.message : 'Error desconocido'
  } finally {
    loading.value = false
  }
})

const eliminarProducto = async (id: number) => {
  try {
    const res = await fetch(`${API_BASE_URL}/productos/${id}`, {
      method: 'DELETE',
    })
    if (!res.ok) {
      throw new Error(`Error HTTP ${res.status}`)
    }
    lista.value = lista.value.filter((p) => p.id !== id)
  } catch (error) {
    console.error('Error al eliminar:', error)
    alert(`No se pudo eliminar el producto`)
  }
}

const deletingProductId = ref<number | null>(null)

const confirmarDelete = (id: number) => {
  deletingProductId.value = id
}
</script>

<template>
  <section class="shop">
    <h2>Listado de productos</h2>

    <p v-if="loading">Cargando productos...</p>
    <p v-else-if="errorMsg">Error: {{ errorMsg }}</p>
    <p v-else-if="lista.length === 0">No hay productos disponibles.</p>

    <div v-else>
      <div v-for="producto in lista" :key="producto.id" class="card">
        <h3>{{ producto.nombre }}</h3>
        <p>Precio: ${{ producto.precio }}</p>
        <button @click="confirmarDelete(producto.id)">Eliminar</button>
        <div v-if="deletingProductId === producto.id">
          <div class="modal">
            <h3>¿Eliminar producto?</h3>
            <button @click="(eliminarProducto(producto.id), (deletingProductId = null))">Si</button>
            <button @click="deletingProductId = null">No</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.shop {
  display: grid;
  gap: 0.75rem;
  font-family: Arial, Helvetica, sans-serif;
}

.card {
  border: 1px solid #dbe3ec;
  background: #fff;
  border-radius: 0.5rem;
  padding: 0.8rem;
}
</style>
