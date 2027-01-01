import { FiArrowUpRight } from "react-icons/fi";
import { pageMetadata, PageSchema } from "@/utils/seo";
import { ArchivePhoto } from "@/components/ArchivePhoto";
import { notFound } from "next/navigation";
import { getPosts } from "@/utils/utils";
import {
  AvatarGroup,
  Column,
  Heading,
  Media,
  Text,
  SmartLink,
  Row,
  Line,
} from "@once-ui-system/core";
import { formatDate } from "@/utils/formatDate";
import { CustomMDX } from "@/components/mdx";
import { ScrollToHash } from "@/components/ScrollToHash";
import { Metadata } from "next";
import { Projects } from "@/components/work/Projects";

export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getPosts(["src", "app", "work", "projects"]);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

type Props = { params: Promise<{ slug: string }> };

async function getArticle({ params }: Props) {
  const { slug } = await params;
  const post = getPosts(["src", "app", "work", "projects"]).find((entry) => entry.slug === slug);
  if (!post) notFound();
  const { metadata } = post;
  const page = {
    path: `/work/${post.slug}`,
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

export default async function Project(props: Props) {
  const { post, page } = await getArticle(props);
  const avatars =
    post.metadata.team?.map((person) => ({
      src: person.avatar,
    })) || [];

  return (
    <Column as="section" className="case-study" maxWidth="m" horizontal="center" gap="l">
      <PageSchema page={page} type="Article" />
      <Column maxWidth="s" gap="16" horizontal="center" align="center">
        <SmartLink href="/work">
          <Text variant="label-strong-m">Projects</Text>
        </SmartLink>
        <Text variant="body-default-xs" onBackground="neutral-weak" marginBottom="12">
          {post.metadata.publishedAt && formatDate(post.metadata.publishedAt)}
        </Text>
        <Heading as="h1" variant="display-strong-m">{post.metadata.title}</Heading>
        <Text as="p" variant="body-default-l">{post.metadata.summary}</Text>
      </Column>
      <Row marginBottom="32" horizontal="center">
        <Row gap="16" vertical="center">
          {post.metadata.team && <AvatarGroup reverse avatars={avatars} size="s" />}
          <Text variant="label-default-m" onBackground="brand-weak">
            {post.metadata.team?.map((member, idx) => (
              <span key={idx}>
                {idx > 0 && (
                  <Text as="span" onBackground="neutral-weak">
                    ,{" "}
                  </Text>
                )}
                <SmartLink href={member.linkedIn}>{member.name}</SmartLink>
              </span>
            ))}
          </Text>
        </Row>
      </Row>
      {post.metadata.images.length > 0 && (
        <Media
          priority
          unoptimized={post.metadata.images[0].startsWith("/broadcast/projects/")}
          aspectRatio="3 / 2"
          sizes="(max-width: 800px) 92vw, 800px"
          radius="none"
          alt={post.metadata.coverAlt || post.metadata.title}
          src={post.metadata.images[0]}
        />
      )}
      <Column style={{ margin: "auto" }} as="article" maxWidth="xs">
        <CustomMDX source={post.content} />
        {post.metadata.link && (
          <a className="broadcast-button project-source" href={post.metadata.link}>
            {post.metadata.linkLabel || "Visit project source"} <FiArrowUpRight aria-hidden="true" style={{ verticalAlign: "middle" }} />
          </a>
        )}
        {post.metadata.images.length > 1 && (
          <section className="project-archive" aria-labelledby="project-material">
            <h2 id="project-material">Project archive</h2>
            {post.metadata.images.slice(1).map((src, index) => (
              <ArchivePhoto key={src} src={src} alt={`Original project image ${index + 1} for ${post.metadata.title}`} />
            ))}
          </section>
        )}
      </Column>
      <Column fillWidth gap="40" horizontal="center" marginTop="40">
        <Line maxWidth="40" />
        <Heading as="h2" variant="heading-strong-xl" marginBottom="24">
          Related projects
        </Heading>
        <Projects exclude={[post.slug]} range={[1, 3]} />
      </Column>
      <ScrollToHash />
    </Column>
  );
}
