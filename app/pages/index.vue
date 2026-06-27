<script setup lang="ts">
import { site } from '../data/site'

useSeoMeta({
title: 'Home',
description: site.description,
ogTitle: `${site.name} · Home`,
ogDescription: site.description,
ogUrl: site.url,
ogType: 'website',
})
</script>

<template>
<v-container>
<h1>Your Nuxt + Vuetify site is running</h1>
<p>Now fill in your SEO, copy, images, and components.</p>

<v-btn color="primary">
Primary CTA
</v-btn>
</v-container>
</template>