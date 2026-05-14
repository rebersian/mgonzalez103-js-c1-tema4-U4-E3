<template>
  <div class="container py-5">
    <div class="card shadow-sm">
      <div class="card-body">
        <h1 class="mb-4 text-primary">Control de accesos</h1>

        <div class="mb-4">
          <label for="role" class="form-label fw-bold"> Selecciona un rol </label>

          <select id="role" class="form-select" v-model="selectedRole" @change="changeRole">
            <option value="Guest">Guest</option>
            <option value="Admin">Admin</option>
            <option value="Editor">Editor</option>
          </select>
        </div>

        <div class="alert alert-info">
          Rol conectado:
          <span class="fw-bold">{{ selectedRole }}</span>
        </div>

        <nav class="d-flex gap-2 mb-4">
          <RouterLink to="/" class="btn btn-outline-secondary"> Guest </RouterLink>

          <RouterLink to="/admin/config" class="btn btn-outline-danger"> Admin </RouterLink>

          <RouterLink to="/admin/editor" class="btn btn-outline-success"> Editor </RouterLink>
        </nav>

        <div class="border rounded p-4 bg-light">
          <router-view />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { setUser } from './services/user.service';

const selectedRole = ref('Guest');

const changeRole = () => {
  switch (selectedRole.value) {
    case 'Admin':
      setUser(true, 'Admin');
      break;

    case 'Editor':
      setUser(true, 'Editor');
      break;

    default:
      setUser(false, 'Guest');
      break;
  }
};

// Inicializar rol al cargar
onMounted(() => {
  changeRole();
});
</script>
