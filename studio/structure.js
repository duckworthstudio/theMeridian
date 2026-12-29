// The left-hand menu of the admin area.
const list = (S, title, type) => S.listItem().title(title).schemaType(type).child(S.documentTypeList(type).title(title))
const byDate = (S, title, filter, field) =>
  S.listItem().title(title).child(S.documentList().title(title).filter(filter).defaultOrdering([{field, direction: "desc"}]))

export const structure = (S) =>
  S.list()
    .title("The Meridian")
    .items([
      list(S, "Stories", "post"),
      list(S, "Videos (Watch)", "video"),
      list(S, "Jobs", "job"),
      list(S, "Authors", "author"),
      S.divider(),
      S.listItem()
        .title("Subscribers")
        .schemaType("subscriber")
        .child(
          S.list()
            .title("Subscribers")
            .items([
              byDate(S, "All subscribers", '_type == "subscriber"', "subscribedAt"),
              byDate(S, "Active", '_type == "subscriber" && status == "subscribed"', "subscribedAt"),
              byDate(S, "Unsubscribed", '_type == "subscriber" && status == "unsubscribed"', "subscribedAt"),
            ]),
        ),
      S.listItem()
        .title("Contact messages")
        .schemaType("message")
        .child(
          S.list()
            .title("Contact messages")
            .items([
              byDate(S, "New", '_type == "message" && status == "new"', "receivedAt"),
              byDate(S, "All messages", '_type == "message"', "receivedAt"),
            ]),
        ),
    ])
