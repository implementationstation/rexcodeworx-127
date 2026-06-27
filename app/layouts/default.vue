<template>
    <v-app>
        <v-app-bar>
            <v-app-bar-title>{{ site.name }}</v-app-bar-title>
        </v-app-bar>

        <v-main>
            <slot />
        </v-main>
    </v-app>
    
</template>

<script setup lang="ts">
import { site } from '~/data/site'
</script>