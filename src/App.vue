<template>
  <div>
    <nav>
      <router-link to="/" custom v-slot="{ href, navigate }">
        <a 
          :href="href" 
          @click="navigate"
        >
          首页
        </a>
      </router-link>
      
      <router-link to="/about" custom v-slot="{ href, navigate }">
        <a 
          :href="href" 
          @click="navigate"
        >
         关于
        </a>
      </router-link>
    </nav>
    <router-view />
  </div>
</template>