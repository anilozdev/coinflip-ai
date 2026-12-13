<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  exclude-result-prefixes="s xhtml">
  <xsl:output method="html" encoding="UTF-8" doctype-system="about:legacy-compat"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8"/>
        <title>Sitemap — Tiny Models</title>
        <style>
          body { background:#0a0a0a; color:#e5e5e5; font:14px/1.5 system-ui,sans-serif; margin:0; padding:24px; }
          h1 { font-size:20px; margin:0 0 4px; }
          p.sub { color:#a3a3a3; margin:0 0 20px; }
          table { border-collapse:collapse; width:100%; }
          th, td { text-align:left; padding:6px 10px; border-bottom:1px solid #262626; vertical-align:top; }
          th { color:#f59e0b; font-size:12px; text-transform:uppercase; letter-spacing:.06em; }
          a { color:#8fc7ef; text-decoration:none; word-break:break-all; }
          a:hover { text-decoration:underline; }
          td.date { color:#a3a3a3; white-space:nowrap; }
          td.alt { color:#a3a3a3; white-space:nowrap; }
        </style>
      </head>
      <body>
        <h1>Tiny Models — Sitemap</h1>
        <p class="sub"><xsl:value-of select="count(s:urlset/s:url)"/> URLs · generated dynamically, see <a href="/">tiny-models.pages.dev</a></p>
        <table>
          <tr><th>URL</th><th>Last modified</th><th>Alternates</th></tr>
          <xsl:for-each select="s:urlset/s:url">
            <tr>
              <td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td>
              <td class="date"><xsl:value-of select="s:lastmod"/></td>
              <td class="alt"><xsl:value-of select="count(xhtml:link)"/></td>
            </tr>
          </xsl:for-each>
        </table>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
