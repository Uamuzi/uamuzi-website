/**
 * SEO component that queries for data with
 * Gatsby's useStaticQuery React hook
 *
 * See: https://www.gatsbyjs.com/docs/how-to/querying-data/use-static-query/
 */

import * as React from "react"
import { useStaticQuery, graphql } from "gatsby"

function Seo({ description, title, children, keywords = [] }) {
  const { site } = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            title
            description
            author
            siteUrl
            ngoOrganizationId
          }
        }
      }
    `
  )

  const metaDescription = description || site.siteMetadata.description
  const defaultTitle = site.siteMetadata?.title
  const siteUrl = site.siteMetadata?.siteUrl
  const canonical = siteUrl ? siteUrl : null

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: defaultTitle,
    url: siteUrl,
    email: "info@uamuzi.org",
    telephone: "+254112729843",
    identifier: {
      "@type": "PropertyValue",
      propertyID: "NGO Organization ID",
      value: site.siteMetadata.ngoOrganizationId,
    },
    sameAs: [
      "https://www.facebook.com/profile.php?id=100090904118726",
      "https://www.instagram.com/uamuziorg/",
      "https://twitter.com/UamuziOrg",
      "https://www.linkedin.com/company/uamuzi",
    ],
  }

  return (
    <>
      <title>{defaultTitle ? `${title} | ${defaultTitle}` : title}</title>
      <meta name="description" content={metaDescription} />
      {keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(`, `)} />
      )}
      {canonical && <link rel="canonical" href={canonical} />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      {siteUrl && <meta property="og:url" content={siteUrl} />}
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={site.siteMetadata?.author || ``} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={metaDescription} />
      
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>

      {children}
    </>
  )
}

export default Seo
