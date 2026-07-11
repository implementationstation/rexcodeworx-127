<script setup lang="ts">
const method = ref<'Email' | 'Phone'>('Email')
const replyTo = ref('')
const message = ref('')
const submitted = ref(false)

const replyLabel = computed(() =>
  method.value === 'Phone' ? 'Phone number' : 'Email address'
)

function submitInquiry() {
  if (!replyTo.value.trim() || !message.value.trim()) return

  console.log({
    method: method.value,
    replyTo: replyTo.value,
    message: message.value
  })

  submitted.value = true
}
</script>

<template>
  <v-card id="inquiry" class="form-b" rounded="xl" elevation="12">
    <v-card-title class="text-h5 font-weight-black">
      Start private inquiry
    </v-card-title>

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
        <v-radio-group
          v-model="method"
          label="Best reply method"
          inline
        >
          <v-radio label="Email" value="Email" />
          <v-radio label="Phone" value="Phone" />
        </v-radio-group>

        <v-window v-model="method" class="mb-4">
          <v-window-item value="Email">
            <v-text-field
              v-model="replyTo"
              label="Email address"
              type="email"
              variant="filled"
            />
          </v-window-item>

          <v-window-item value="Phone">
            <v-text-field
              v-model="replyTo"
              label="Phone number"
              type="tel"
              variant="filled"
            />
          </v-window-item>
        </v-window>

        <v-textarea
          v-model="message"
          label="Short note"
          rows="4"
          auto-grow
          variant="filled"
        />

        <v-btn
          type="submit"
          color="primary"
          size="large"
          rounded="lg"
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
.form-b {
  background: #fbfaf7;
  border: 1px solid rgba(185, 139, 69, 0.35);
}
</style>