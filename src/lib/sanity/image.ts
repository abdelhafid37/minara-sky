import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { client } from "./client";

const builder = createImageUrlBuilder(client);

export default function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
