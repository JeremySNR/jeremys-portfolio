import { pageMetadata, PageSchema } from "@/utils/seo";
import { Column, Heading } from "@once-ui-system/core";
import { getPosts } from "@/utils/utils";
import { EssayList } from "@/components/home/EssayList";
import { Mailchimp } from "@/components/Mailchimp";
import { Posts } from "@/components/blog/Posts";
import { blog, newsletter } from "@/resources";

export const metadata = pageMetadata(blog);

export default function Blog() {
  return (
    <Column maxWidth="m" paddingTop="24">
      <PageSchema page={blog} type="CollectionPage" />
      <Heading marginBottom="l" variant="heading-strong-xl" marginLeft="24">
        Writing.
      </Heading>
      <p className="index-intro">I write about AI funding outside London, agent safety and what UK policy means for people building companies here.</p>
      <Column fillWidth flex={1} gap="40">
        <Posts range={[1, 1]} thumbnail />
        <Posts range={[2, 3]} columns="2" thumbnail direction="column" />
        {newsletter.display && <Mailchimp marginBottom="l" />}
        <h2 className="editorial-heading">Elsewhere</h2>
        <EssayList />
        {getPosts(["src", "app", "blog", "posts"]).length > 3 && (
          <>
            <Heading as="h2" variant="heading-strong-xl" marginLeft="l">
              Archive
            </Heading>
            <Posts range={[4]} columns="2" />
          </>
        )}
      </Column>
    </Column>
  );
}
