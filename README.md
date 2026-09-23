# Boundary-by-Mask Project Page

Project page for:

**Boundary-by-Mask: Few-Shot Instance Segmentation with Mask-Conditioned
Boundary Learning for Texture-Poor Industrial Parts**

Accepted to the 2026 IEEE/RSJ International Conference on Intelligent Robots
and Systems (IROS 2026).

Website: <https://yutakayoshinaga.github.io/BoundaryByMask-website/>

## Publication links and consistency

The disabled **IEEE Paper · Coming soon** button is reserved for the IEEE Xplore
publication link. Replace it with a link when that version is available, and
update the matching label in the code repository README and `docs/index.html`.
Keep the arXiv and Code links available separately.

The author affiliations are Yutaka Yoshinaga and Koichi Hashimoto at Tohoku
University, and Naoya Chiba at Osaka University. Reported scores refer to
Table II of the paper, not an evaluation on the code repository's sample data.
The BibTeX entry matches the code repository README.

## Search indexing after deployment

The canonical project URL is
`https://yutakayoshinaga.github.io/BoundaryByMask-website/`.
`index.html` includes canonical, social-preview, citation, and scholarly-article
metadata. `sitemap.xml` lists the project page. These help describe and discover
the page; they do not guarantee indexing or search rankings.

1. Deploy the site and confirm both the project URL and
   `https://yutakayoshinaga.github.io/BoundaryByMask-website/sitemap.xml` return HTTP 200.
2. In [Google Search Console](https://search.google.com/search-console/), add a
   **URL-prefix** property using the canonical project URL, including its path.
3. Choose **HTML tag** verification. Add the exact `google-site-verification`
   meta tag provided by Google to the `<head>` of `index.html`, deploy it, and
   complete verification. Keep that tag in future updates.
4. Submit `sitemap.xml` in the property's Sitemaps screen.
5. Inspect the canonical project URL, run a live test, and request indexing.
   Check the reported indexing status if the page still does not appear.

A `robots.txt` file inside `/BoundaryByMask-website/` would not control crawling:
robots rules belong at the host root, `https://yutakayoshinaga.github.io/robots.txt`.
No project-level robots file is needed to allow indexing.
Link to the canonical page from an author or lab website and, when updating the
arXiv record, include the project and code URLs so readers and crawlers can find them.

References: [Google ownership verification](https://support.google.com/webmasters/answer/9008080),
[requesting a recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl),
and [sitemap submission](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## License

The website source code is available under the [MIT License](LICENSE).
The paper and its reproduced figures retain their original rights.
