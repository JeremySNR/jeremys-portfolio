import { pillars } from "@/resources/travel";
import { JeremyBio } from "@/components/JeremyBio";
import { pageMetadata, PageSchema } from "@/utils/seo";
import { notFound } from "next/navigation";
import { HeadingNav } from "@/components/ArticleNavigation";
import { CustomMDX } from "@/components/mdx";
import { ScrollToHash } from "@/components/ScrollToHash";
import {
  Column,
  Heading,
  Icon,
  Row,
  Text,
  SmartLink,
  Avatar,
  Media,
  Line,
} from "@once-ui-system/core";
import { baseURL, blog, person } from "@/resources";
import { formatDate } from "@/utils/formatDate";
import { getBlogPosts } from "@/utils/utils";
import { Metadata } from "next";
import { Posts } from "@/components/blog/Posts";
import { ShareSection } from "@/components/blog/ShareSection";

export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

type Props = { params: Promise<{ slug: string }> };

async function getArticle({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPosts().find((entry) => entry.slug === slug);
  if (!post) notFound();
  const { metadata } = post;
  const page = {
    path: `/blog/${post.slug}`,
    title: metadata.title,
    description: metadata.summary,
    image: metadata.images[0] || metadata.image,
    canonical: metadata.canonical,
    publishedAt: metadata.publishedAt,
  };
  return { post, page };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return pageMetadata((await getArticle(props)).page);
}

export default async function Blog(props: Props) {
  const { post, page } = await getArticle(props);
  return (
    <Row fillWidth>
      <Row maxWidth={12} m={{ hide: true }} />
      <Row fillWidth horizontal="center">
        <Column as="section" maxWidth="m" horizontal="center" gap="l" paddingTop="24">
          <PageSchema page={page} type="BlogPosting" />
          <Column maxWidth="s" gap="16" horizontal="center" align="center">
            <SmartLink href={post.metadata.pillar ? "/blog" : "/blog#archive"}>
              <Text variant="label-strong-m">{post.metadata.pillar ? "AI in travel" : "Writing archive"}</Text>
            </SmartLink>
            <Text variant="body-default-xs" onBackground="neutral-weak" marginBottom="12">
              {post.metadata.publishedAt && formatDate(post.metadata.publishedAt)}
            </Text>
            <Heading as="h1" variant="display-strong-m">{post.metadata.title}</Heading>
            <Text as="p" variant="body-default-l">{post.metadata.summary}</Text>
          </Column>
          <Row marginBottom="32" horizontal="center">
            <Row gap="16" vertical="center">
              <Avatar size="s" src={person.avatar} />
              <Column maxWidth="s" gap="4">
                <Text variant="label-default-m" onBackground="brand-weak">
                  {person.name}
                </Text>
                {post.metadata.pillar && post.metadata.format === "article" && (
                  <Text as="p" variant="body-default-s"><JeremyBio /></Text>
                )}
              </Column>
            </Row>
          </Row>
          {post.metadata.pillar && (
            <div className="recording-links">
              <span className="archive-meta">{pillars[post.metadata.pillar].title} · {post.metadata.format === "video" ? "Short video" : "Monthly article"}</span>
              <div className="channel-links">
                {post.metadata.linkedin && <a href={post.metadata.linkedin}>Watch on LinkedIn</a>}
                {post.metadata.format === "article" && post.metadata.linkedinArticle && <a href={post.metadata.linkedinArticle}>Read the article on LinkedIn</a>}
                {post.metadata.tiktok && <a href={post.metadata.tiktok}>Watch on TikTok</a>}
              </div>
            </div>
          )}
          {post.metadata.image && (
            <Media
              src={post.metadata.image}
              alt={post.metadata.title}
              aspectRatio="16/9"
              priority
              sizes="(max-width: 768px) 92vw, 768px"
              border="neutral-alpha-weak"
              radius="l"
              marginTop="12"
              marginBottom="8"
            />
          )}
          <Column as="article" maxWidth="s">
            <CustomMDX source={post.content} />
            {post.metadata.canonical && (
              <Text variant="body-default-s" onBackground="neutral-weak" marginTop="24">
                First published on{" "}
                <SmartLink href={post.metadata.canonical}>{new URL(post.metadata.canonical).hostname}</SmartLink>.
              </Text>
            )}
          </Column>

          <ShareSection title={post.metadata.title} url={`${baseURL}${blog.path}/${post.slug}`} />

          {post.metadata.pillar ? (
            <SmartLink href="/blog">More AI in travel videos and articles</SmartLink>
          ) : (
            <Column fillWidth gap="40" horizontal="center" marginTop="40">
              <Line maxWidth="40" />
              <Heading as="h2" variant="heading-strong-xl" marginBottom="24">Earlier essays</Heading>
              <Posts exclude={[post.slug]} range={[1, 2]} columns="2" thumbnail direction="column" />
            </Column>
          )}
          <ScrollToHash />
        </Column>
      </Row>
      <Column
        maxWidth={12}
        paddingLeft="40"
        fitHeight
        position="sticky"
        top="80"
        gap="16"
        m={{ hide: true }}
      >
        <Row
          gap="12"
          paddingLeft="2"
          vertical="center"
          onBackground="neutral-medium"
          textVariant="label-default-s"
        >
          <Icon name="document" size="xs" />
          On this page
        </Row>
        <HeadingNav fitHeight />
      </Column>
    </Row>
  );
}
