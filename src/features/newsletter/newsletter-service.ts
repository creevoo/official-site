import { loopsClient } from "@shared/libs";
import { createServerFn } from "@tanstack/react-start";
import z from "zod";

export const joinWatlist = createServerFn()
  .inputValidator(
    z.object({
      email: z.email(),
    })
  )
  .handler(async (ctx): Promise<void> => {
    const { data } = ctx;
    const parsedName = data.email.split("@")[0];
    const payload = {
      email: data.email,
      firstName: parsedName,
      subscribed: true,
      mailingLists: {
        cm624i1n500pk0mjphqxo8ype: true,
      },
    };

    await loopsClient.post("/v1/contacts/create", {
      ...payload,
    });
  });
