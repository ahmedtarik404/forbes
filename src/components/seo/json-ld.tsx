interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Injects a schema.org JSON-LD `<script>`. The payload is app-controlled (built from
 * our own data), so serialising it into the tag is safe.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
