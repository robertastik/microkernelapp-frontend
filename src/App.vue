<template>
  <div class="layout">
    <header class="topbar">
      <h1>Tienda (MicroKernel)</h1>
      <nav class="navbar-links">
        <RouterLink to="/">Productos</RouterLink>
        <RouterLink to="/productos/nuevo">Nuevo producto</RouterLink>
      </nav>
    </header>

    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  padding: 1rem;
  background: #f3f5f8;
  font-family: Arial, Helvetica, sans-serif;
}

.topbar {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin-bottom: 1.5rem;
}

.navbar-links {
  padding-left: 2rem;
}

nav {
  display: flex;
  gap: 0.75rem;
}

nav a {
  color: #1d2124;
  text-decoration: none;
  font-weight: 600;
}

nav a.router-link-exact-active {
  text-decoration: underline;
}

.content {
  max-width: 900px;
}
</style>
