<script setup lang="ts">
const method = ref<'Email' | 'Phone'>('Email')
const replyTo = ref('')
const message = ref('')
const submitted = ref(false)

const replyLabel = computed(() =>
  method.value === 'Phone' ? 'Your phone number' : 'Your email address'
)

function submitInquiry() {
  if (!replyTo.value.trim() || !message.value.trim()) return

  // Variant A: local-only proof.
  // Later this becomes a POST to /api/contact.
  console.log({
    method: method.value,
    replyTo: replyTo.value,
    message: message.value
  })

  submitted.value = true
}
</script>

<template>
  <v-card
    id="inquiry"
    class="inquiry-card"
    elevation="10"
    rounded="xl"
  >
    <v-card-title class="text-h5 font-weight-bold">
      Leave a short note
    </v-card-title>

    <v-card-subtitle>
      Choose how you would like a reply, then leave the message.
    </v-card-subtitle>

    <v-card-text>
      <v-alert
        v-if="submitted"
        type="success"
        variant="tonal"
        class="mb-4"
      >
        Inquiry captured locally. Real delivery gets wired next.
      </v-alert>

      <v-form @submit.prevent="submitInquiry">
        <v-select
          v-model="method"
          :items="['Email', 'Phone']"
          label="Preferred reply method"
          variant="outlined"
        />

        <v-text-field
          v-model="replyTo"
          :label="replyLabel"
          :type="method === 'Email' ? 'email' : 'tel'"
          variant="outlined"
        />

        <v-textarea
          v-model="message"
          label="Message"
          rows="5"
          auto-grow
          variant="outlined"
        />

        <v-btn
          type="submit"
          color="primary"
          size="large"
          block
          :disabled="!replyTo.trim() || !message.trim()"
        >
          Send private inquiry
        </v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.inquiry-card {
  border: 1px solid rgba(18, 32, 51, 0.08);
  background: rgba(255, 255, 255, 0.92);
}
</style>