<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow?: string
    headline?: string
    subline?: string
    primaryLabel?: string
  }>(),
  {
    eyebrow: 'Squaw-Valley.com',
    headline: 'This domain is not parked. It is being held deliberately.',
    subline:
      'For acquisition interest, partnership discussion, or a direct private inquiry, leave a reply method and a short note.',
    primaryLabel: 'Leave the note'
  }
)
</script>

<template>
  <section class="hero-c">
    <v-container class="py-12 py-md-16">
      <v-row align="center" class="hero-grid">
        <v-col cols="12" md="7">
          <p class="eyebrow">
            {{ eyebrow }}
          </p>

          <h1>
            {{ headline }}
          </h1>
        </v-col>

        <v-col cols="12" md="5">
          <div class="right-stack">
            <v-sheet class="side-note" rounded="xl">
              <p>
                {{ subline }}
              </p>

              <v-btn
                color="primary"
                size="large"
                rounded="lg"
                href="#inquiry"
              >
                {{ primaryLabel }}
              </v-btn>
            </v-sheet>

            <slot />
          </div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style scoped>
.hero-c {
  min-height: 100vh;
  display: grid;
  align-items: center;
  background:
    linear-gradient(180deg, rgba(251, 250, 247, 0.96), rgba(234, 244, 248, 0.96)),
    repeating-linear-gradient(
      135deg,
      rgba(44, 107, 143, 0.12) 0,
      rgba(44, 107, 143, 0.12) 1px,
      transparent 1px,
      transparent 18px
    );
}

.hero-grid {
  row-gap: 2rem;
}

.eyebrow {
  color: #b98b45;
  font-weight: 900;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

h1 {
  max-width: 860px;
  color: #122033;
  font-size: clamp(3rem, 7vw, 6.8rem);
  line-height: 0.86;
  letter-spacing: -0.075em;
}

.right-stack {
  display: grid;
  gap: 1.25rem;
}

.side-note {
  padding: 1.5rem;
  background: #122033;
  color: #fbfaf7;
}

.side-note p {
  margin-bottom: 1.5rem;
  color: rgba(251, 250, 247, 0.84);
  line-height: 1.7;
}
</style>