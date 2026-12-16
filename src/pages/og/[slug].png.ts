import type { APIRoute, GetStaticPaths } from 'astro';
import { profile } from '../../data/profile';
import { renderOg, type OgProps } from '../../lib/og';
import { getPosts } from '../../lib/posts';

// One image for the homepage, one per post.
export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPosts();
  const home: OgProps = { label: '1. e4', title: profile.name, footer: profile.headline };
  return [
    { params: { slug: 'home' }, props: home },
    ...posts.map((post) => ({
      params: { slug: post.id },
      props: { label: profile.sections.blog.label, title: post.data.title, footer: profile.name },
    })),
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props as OgProps);
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
