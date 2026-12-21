# Micro

The Micro manifesto. Hey Micro (heymicro.org) is our public mission and project website; micro.mu is the hosted workspace. Micro is open source and can be self-hosted.

## Technology should work for you.

Your life does not belong to tech companies. Your conversations, your memories, your attention. They shouldn’t be the price of admission.

## A personal space of your own.

Micro is your own place on the internet. A workspace you control, with the tools you need and an assistant that works for you. Somewhere to read a message, keep a list, help a child learn or ask for help with your day. Micro is open source and can be self-hosted.

You should be able to run it yourself, ask someone you trust to host it, or use our hosted service. The space should remain yours whichever way you access it.

## Your life should not depend on one account.

An email address becomes part of your identity. Conversations, documents and everyday tools accumulate around it. Losing access to one provider’s account can disrupt all of them.

We want a personal domain, useful software and the ability to move to add up to something more durable. Keeping your address and information should not require staying with the same company forever.

## Convenience without dependence.

We shouldn't have to choose between managing dozens of disconnected services and entrusting our entire digital lives to one company. An alternative should bring things together without locking people in.

## Choice without starting over.

You shouldn’t have to leave every familiar service at once. Keep what works. Connect an existing mailbox, use a trusted mail provider to deliver messages, and choose where the rest of your space runs. That is the direction we are building towards.

Independence does not mean operating every piece of infrastructure yourself. It means being able to replace a provider without losing the rest of your life online.

## Open protocols, familiar tools.

Your workspace should not depend on a single interface. A mailbox should work with ordinary mail clients, files with standard file clients, and conversations with compatible messaging clients. Micro already implements IMAP, SMTP, XMPP, SSH and SFTP, and lets software and assistants connect through HTTP and MCP. Operators decide which interfaces to enable and how to expose them securely.

We want calendar and contacts to work with familiar clients too, using CalDAV and CardDAV. That is work still ahead of us. Running a server should be straightforward; connecting to someone else’s server should be simpler still. Both should respect your account and permissions.

## Apps for the things you do.

A useful space needs more than a conversation box. A shopping list, a learning activity, a place to keep something you want to remember. Apps give those activities an interface of their own.

You should be able to use an app, change it, make one with an assistant or bring one made elsewhere. Open source lets people contribute and adapt these tools instead of depending on a single app store.

## Personal does not mean alone.

Some things are private; others belong with family and friends. Sharing an activity should be as simple as sending a link. Sharing its saved information should be a separate, deliberate choice.

Children need appropriate tools and real boundaries around accounts, data and spending. A family experience has to earn that trust through its design.

## Assistance within your space.

An assistant can help you understand a message, prepare a reply, remember a commitment or create an app. It should work with the tools you choose and the information you allow it to use.

Reading your mail or opening an app should not require talking to a model. Assistance should be available when it helps, with clear permission for actions taken on your behalf.

## Help without the hooks.

Our commitment is simple: no selling your attention and no designing for addiction. Our own interfaces should serve the activity you came for. Third-party content and services may have their own advertising and policies; those dependencies should be clear.

The measure is whether the software helps you get on with your life.

## Ownership has to work in practice.

Available source code is a foundation. So are understandable permissions, open interfaces, usable exports and backups you can restore. Running your own server should not mean accepting a fragile system only its author can repair.

We want setup and maintenance to become easier, with assistance that explains problems and carries out bounded, reviewable changes. Recovery must still work when the assistant does not.

## Public infrastructure for everyday life.

We want this software to be useful infrastructure that people can understand, improve and operate independently. Built for public benefit, with room for individuals, families and other organisations to take part.

You don’t need to write code or run a server to shape it. The people who use it should help decide what matters.

## Independence is something we build.

Micro already brings apps, mail services and assistants together, but the complete experience described here is a direction. Connecting existing mailboxes, calendar and contact sync, moving between providers, restoring a whole space and protecting separate child profiles still need work.

External models and connected services receive information needed for the operations you enable. Self-hosting does not make those dependencies disappear. We should make them visible and replaceable, and be honest about what works today.

## Help shape Micro.

Use it. Tell us what helps and what gets in your way. Contribute an app, suggest an improvement or share the idea with someone who wants an alternative. A personal space should be shaped by the lives it serves.

[Use Micro](https://micro.mu) · [Run Micro yourself](https://heymicro.org/install) · [Send feedback](https://heymicro.org/feedback)


## Website publishing

Every public HTML page has a unique title and description, its canonical https://heymicro.org URL, and Open Graph and social preview metadata. The homepage describes the WebSite and Organization; blog posts use BlogPosting structured data. When adding a post, link it from the blog index, add its URL to sitemap.xml, and add an item to blog/feed.xml with its actual title, summary and publication date if known. Use the actual visible article author and date in structured data; do not invent dates or keywords. The social preview image is the existing public workspace screenshot. Keep internal links canonical and descriptions specific to the page.

## Website counts

Run `awk -f counts.awk /path/to/heymicro-access.log` against a dedicated combined-format access log for the period of interest. Keep logs outside the website. The host must log the original request including the query string and bypass caching for /action.txt. Confirm a test click increments the relevant counter before relying on the numbers.

Home, pricing, install and setup-form count page requests. Other rows count link clicks, including repeat clicks. These are approximate, with basic bot filtering. Caching, privacy preferences and script blocking can reduce counts. Compare with actual registrations, form responses and payments separately. No visitor identifiers are assigned.
