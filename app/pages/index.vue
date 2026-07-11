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
  <main>
    <LandingHeroC>
      <SimpleContactFormB />
    </LandingHeroC>
  </main>
</template>