<template>
  <details class="front-matter" open>
    <summary>{{ t("document.frontMatter") }}</summary>
    <p v-if="error" class="error-text">{{ t("document.frontMatterError", { message: error }) }}</p>
    <table v-if="frontMatter">
      <tbody>
        <tr v-for="[key, value] in Object.entries(frontMatter)" :key="key">
          <th>{{ key }}</th>
          <td>{{ formatValue(value) }}</td>
        </tr>
      </tbody>
    </table>
  </details>
</template>

<script setup lang="ts">
// Shows a document's YAML front matter (e.g. the name and tools of an agent or skill) as a table.
import { useI18n } from "vue-i18n";

defineOptions({ name: "FrontMatterTable" });

defineProps<{
  /** Parsed front matter, or null when it could not be parsed. */
  frontMatter: Record<string, unknown> | null;
  /** Parse error, or null. */
  error: string | null;
}>();

const { t } = useI18n();

function formatValue(value: unknown): string {
  return typeof value === "string" ? value : JSON.stringify(value);
}
</script>

<style scoped>
.front-matter {
  margin: 0 0 20px;
  padding: 8px 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--bg-soft);
}

summary {
  color: var(--text-muted);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

table {
  margin-top: 6px;
  border-collapse: collapse;
  font-size: 13px;
}

th {
  padding: 3px 16px 3px 0;
  color: var(--text-muted);
  font-weight: 600;
  text-align: left;
  vertical-align: top;
  white-space: nowrap;
}

td {
  padding: 3px 0;
}
</style>
