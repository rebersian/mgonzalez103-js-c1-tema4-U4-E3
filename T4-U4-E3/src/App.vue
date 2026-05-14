<template>
  <div style="padding: 20px">
    <h1>Vue Roles App</h1>

    <nav style="display: flex; gap: 10px; margin-bottom: 20px">
      <RouterLink to="/">Guest</RouterLink>
      <RouterLink to="/admin/config">Admin</RouterLink>
      <RouterLink to="/admin/editor">Editor</RouterLink>
    </nav>

    <router-view />
  </div>
</template>
<script setup lang="ts">
import { setUser } from './services/user.service';
setUser(true, 'Admin');
</script>
