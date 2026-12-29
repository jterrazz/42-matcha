<template>
  <router-link :to="{ name: 'message', params: { username } }" class="d-block">
    <li class="d-flex align-items-center">
      <CenterImage square class="rounded-circle overflow-hidden w-md" />
      <div class="mx-3">
        <span>{{ name }}</span><br />
        <span class="text-muted">{{ lastMessage }}</span>
      </div>
    </li>
  </router-link>
</template>

<script>
import CenterImage from "../atoms/CenterImage";
export default {
  name: "ContactRow",
  components: { CenterImage },
  props: {
    username: { type: String, required: true },
    name: { type: String, default: "" },
    lastMessage: { type: String, default: "" }
  }
};
</script>
