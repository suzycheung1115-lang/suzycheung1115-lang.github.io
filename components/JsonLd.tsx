/** Structured data (schema.org JSON-LD) that tells search engines and AI
 *  assistants who Yan is and what each project is. `<` is escaped so text
 *  can't close the script tag. */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
