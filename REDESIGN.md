# Website redesign: process tracker

Last updated: 2026-12-27

## Process

| Step | Status |
|---|---|
| 1. Analyse the current site | Done |
| 2. Define the goals | Never formally confirmed |
| 3. Refresh the content | First version done |
| 4. Decide on form (structure, language, look, technology) | Done |
| 5. Build | First version done |
| 6. Review and publish | First version committed on master; push by the user |

## Next version

- Preview it before it goes live.
- The HTML and CSS files at the repository root are now the source; the content draft below is a record and may differ from the pages.
- Approved since the first version: contact links under the header; order is Eclipse Vert.x, Community, Mentoring, Performance, Career, Other projects; no highlight boxes; TechEmpower not made prominent; open source mentioned lightly; added the 2026 Quarkus Insights talk.

## Decisions

- Ignore the `alex/` folder.
- The site does not name the current employer explicitly; this is not a secret to protect. The career story stops at Red Hat.
- Java Champion.
- Project lead of Eclipse Vert.x (current).
- CRaSH is not relevant enough for the main page: removed from About and Projects. Its talks stay on the Speaking page.
- Co-leader of Mars JUG (current).
- Remove GateIn and JBoss Portal from Projects (outdated). Mention leading JBoss Portal in Career, and keep the portal talks on the Speaking page.
- Keep the earlier projects (relevant).
- Keep the current portrait for the moment; a new one will be provided later.
- Eclipse Vert.x project lead comes first: it is the main duty.
- The site should reflect a passion for open source, Java and middleware.
- Naming: the first occurrence on each page reads "Eclipse Vert.x" (guideline). "Vert.x" is fine after that.
- No "Get involved" section.
- The site should reflect a personal involvement in performance, especially the TechEmpower Framework Benchmark.
- Career timeline is in reverse order: today at the top.
- Content scope: anything that reflects the career and current activity, paid or community. 
- Link to LinkedIn .
- Structure: a few pages at most. Add a page only when it is necessary.
- Two pages to start: a main page, and a separate Speaking page.

## Analysis summary

- Single page with three tabs and a sidebar. Content last changed in 2016.
- Placeholder text on the home tab, and a 2013 footer.
- Fixed 534px layout, no mobile support, jQuery 1.2.6.
- The Twitter feed uses a retired API. The blog feed is untested.
- The email link needs JavaScript.
- Links whose host no longer resolves: Cargo, Mars JUG, Thomas Heute, Wesley Hales.
- Links in error: Spaz (404), Chris Laprun (404), CRaSH (503, possibly temporary), myOpenID (400).
- Links that redirect elsewhere: Ceylon, Ales Justin.
- Links containing your name or handle were not tested.

## Content draft

Wording not yet reviewed as a whole. Source: current site and the Java Champion nomination document (the user's Google Doc).

### Main page

**Julien Viet**
Project lead of Eclipse Vert.x · Java Champion

#### About
I'm the project lead of Eclipse Vert.x, a toolkit for building reactive applications on the JVM, and a Java Champion. I'm passionate about open source, Java and middleware. In 2001, when I saw that a new generation of servers was being written in Java, with Java EE and Tomcat, I could hardly believe it was possible. I started reading open source projects like Tomcat and JBoss AS to understand how it was done in practice. I began contributing in 2002, and have since worked at JBoss, Red Hat and eXo Platform. I contribute to Netty and co-lead the Marseille Java User Group, which I founded. I hold an engineering degree from Institut National des Télécommunications.

#### Eclipse Vert.x
[Eclipse Vert.x](https://vertx.io/) is a toolkit for building reactive applications on the JVM, and leading it is my main job. I started working on it as a contributor and later became project lead.

It is the networking and runtime foundation for other open source projects, including Quarkus, the Apache Cassandra Sidecar and the Gravitee API Gateway.

#### Performance
Performance matters to me: it weighs heavily when people choose a technology, and it is important to make the best use of resources. For many years I pushed Vert.x in the TechEmpower Framework Benchmark, and one result I'm proud of is reaching the #1 rank in all the database benchmarks, after I implemented PostgreSQL pipelining in the [Vert.x client I created](https://github.com/eclipse-vertx/vertx-sql-client) ([slides](https://speakerdeck.com/vietj/real-world-http-benchmarking-lessons-learned)).

The same interest shows in my other work: I contribute to Netty, I created the initial prototype of Hyperfoil, a benchmarking tool, and I [speak about HTTP benchmarking](https://www.youtube.com/watch?v=wzw5Q89IgKE).

#### Career
- Started with Java 1.1.4.
- 2002: started contributing to JBoss Application Server.
- 2002: guest researcher at NIST (National Institute of Standards and Technology).
- 2003: hired by JBoss Inc, as one of the first European employees. Led the development of JBoss Portal.
- 2006: joined Red Hat through its acquisition of JBoss.
- 2008 to 2014: eXo Platform
- 2014: rejoined Red Hat, to work on Eclipse Vert.x as a contributor.
- Eclipse Vert.x: later became project lead, and still is.
- Eclipse Foundation: involvement led to policy changes that made life easier for project maintainers.

#### Projects
- **Eclipse Vert.x:** a toolkit for building reactive applications on the JVM. Project lead.
- **Reactive database drivers:** brought Java to the top of the TechEmpower Framework Benchmark in 2017.
- **Netty:** contributor for over ten years.
- **Hyperfoil:** a benchmarking tool. Created the initial prototype.
- **Fabric8 Kubernetes client:** implemented the Vert.x-based HTTP client.
- **Earlier:** Ceylon, JBoss Application Server, Cargo

#### Mentoring
I enjoy helping people find their way into open source. I've mentored students several times through Google Summer of Code, including work in 2019 on the Eclipse Vert.x SQL client, and I support new contributors informally too.

I also teach strategy games to students, as a playful way into algorithms and problem-solving.

#### Community
- Java Champion
- Member of the Eclipse Foundation
- Founder and co-leader of Mars JUG
- Java Community Process: JSR 286 (Portlet Specification 2.0), JSR 362 (Portlet Specification 3.0) and JSR 283 (Content Repository for Java 2.0)

#### Contact
- [LinkedIn](https://www.linkedin.com/in/julienviet/)
- Email: julien@julienviet.com (as on the current site)
- [GitHub](https://github.com/vietj)
- [Instagram](https://www.instagram.com/vietjulien/)

### Speaking page

Talks about Eclipse Vert.x, performance and open source. [This introduction comes before any talk title.]

Titles are in the language used in the source.

| Year | Event | Talk | Link |
|---|---|---|---|
| 2026 | Quarkus Insights #245 | HTTP/3 support coming in Vert.x 5.1 | [video](https://www.youtube.com/watch?v=F-Al8g1ueCs) |
| 2025 | Make IT | Going Reactive with Vert.x 5 | [schedule](https://makeit.si/schedule/) |
| 2023 | Barcelona JUG | Real-world HTTP performance benchmarking, lessons learned | [video](https://www.youtube.com/watch?v=HrJpQvZgsvw) · [slides](https://speakerdeck.com/vietj/real-world-http-benchmarking-lessons-learned) |
| 2021 | Devoxx France | Benchmark HTTP grandeur nature | [video](https://www.youtube.com/watch?v=wzw5Q89IgKE) |
| 2020 | Poitou JUG | Benchmark HTTP grandeur nature | [video](https://www.youtube.com/watch?v=EnWNUaZKJXc) |
| 2019 | Devoxx Belgium | Real-world HTTP performance benchmarking, lessons learned | [video](https://www.youtube.com/watch?v=2lzvsyoooTk) |
| 2019 | Devoxx Poland | Real-world HTTP performance benchmarking, lessons learned | [video](https://www.youtube.com/watch?v=JDkm6MqzGP4) · [abstract](https://cfp.2019.devoxx.pl/talk/NKY-9000/Real-world_HTTP_performance_benchmarking,_lessons_learned.html) · [slides](https://speakerdeck.com/vietj/real-world-http-benchmarking-lessons-learned) |
| 2019 | JUG Summer Camp | Benchmark HTTP grandeur nature | [abstract](https://www.jugsummercamp.org/edition/10/presentations/mIZm2uM9bYJB2MUxe4K6) |
| 2019 | JBCNConf | Real-world HTTP performance benchmarking, lessons learned | [video](https://www.youtube.com/watch?v=EtSpRZbfSOc) · [profile](https://www.jbcnconf.com/2019/infoSpeaker.html?ref=0ad9d5343d1ee682de4fd65c3df75aac55029fac) |
| 2018 | RivieraDev | Applications et librairies réactives avec RxJava 2 | |
| 2018 | EclipseCon France | Reactive Cuisine (with Clément Escoffier) | [video](https://www.youtube.com/watch?v=-feoJQC5y-c) |
| 2018 | RivieraDev | Reactive Cuisine | |
| 2018 | QCon Shanghai | Real-world HTTP performance benchmarking, lessons learned | |
| 2018 | YaJUG | Application réactive avec Eclipse Vert.x | |
| 2018 | LOR'n'JUG | Applications réactives avec Eclipse Vert.x | |
| 2017 | Devoxx France | Applications réactives avec Eclipse Vert.x (with Julien Ponge) | [video](https://www.youtube.com/watch?v=ZkWsilpiSqw) |
| 2017 | Devoxx US | Better performance with HTTP/2 | [video](https://www.youtube.com/watch?v=2pkjavkBsjE) |
| 2017 | KotlinConf | Inter-Reactive Kotlin Applications | [video](https://www.youtube.com/watch?v=__IUrGBWreM) |
| 2017 | RivieraDev (listed as JUDCon) | Un écosystème pour construire des applications réactives | |
| 2017 | RivieraDev (listed as JUDCon) | Microservices hautes performances avec HTTP/2 et gRPC | |
| 2017 | Paris JUG | Applications réactives avec Eclipse Vert.x | [video](https://www.youtube.com/watch?v=MFOih87fgDA) |
| 2017 | PerfUG | Vert.x, le toolkit réactif | [article](https://blog.octo.com/meetup-perfug--vert.x-le-toolkit-reactif) |
| 2017 | Kotlin Meetup Paris | Inter-Reactive Kotlin Applications | [event](https://www.meetup.com/fr-FR/kotlin-paris-meetup/events/245113541/) |
| 2016 | Devoxx Belgium | Better performance with HTTP/2 | [video](https://www.youtube.com/watch?v=ycA9orpQlxg) |
| 2016 | RivieraDev | De meilleures performances avec HTTP/2 | |
| 2016 | Devoxx France | Vert.x, passez de 0 à (micro-)héros | |
| 2015 | Devoxx France | Applications concurrentes polyglottes avec Vert.x | |
| 2015 | Mix-IT | Applications concurrentes polyglottes avec Vert.x | [video](https://www.infoq.com/fr/presentations/applications-concurrentes-polyglottes-vertx/) |
| 2015 | Alpes JUG | User group talk | [event](https://www.alpesjug.fr/?p=2849) |
| 2015 | Lava JUG | Applications concurrentes polyglottes | [event](https://www.lavajug.org/2015/05/21/applications-concurrentes-polyglottes.html) |
| 2015 | RivieraDev | Conference talk | |
| 2014 | GR8Conf | The shell for the Java Virtual Machine (CRaSH) | |
| 2013 | JavaZone | The shell for the Java Platform (CRaSH) | |
| 2013 | Devoxx France | CRaSH tools in action | |
| 2012 | Devoxx World | CRaSH tools in action | |
| 2012 | Devoxx France | Quickie on CRaSH | |
| 2010 | JUDCon | Advanced JCR Persistence in the GateIn Portal Framework | |
| 2008 | JavaZone | What's new and cool in Portlet 2.0 | |
| 2008 | WebExpo Bern | What's new and cool in Portlet 2.0 | |
| 2006 | JavaOne | Portlet Best Practices | |
| 2005 | Javapolis | JBoss Portal | |

Also spoke several times at JBoss World (no dates or titles).

Links dropped because they failed when checked on 2026-12-27: Devoxx France 2015 and 2016 (unreachable), RivieraDev 2016 to 2018 (404), QCon Shanghai (451), YaJUG (404), LOR'n'JUG (redirects to a generic page).

### To check

- Events inferred from upload dates: Devoxx Belgium 2019 (video 2lzvsyoooTk) and Devoxx US 2017 (video 2pkjavkBsjE).
- A CRaSH talk video (https://www.youtube.com/watch?v=PgwcbP-35L8) has no known event.
- Interviews found, not yet on the site: InfoQ podcast on Vert.x 3.5 (bfcoL7w1yt4), Quarkus Insights 157 (_ySDxHRYaF4).
- An InfoQ description says project lead since January 2016.
- PostgreSQL pipelining and the #1 rank: slides received (HTTP benchmarking deck). Result covers all database benchmarks. Still needed: the year, and confirmation that this deck matches the 2019 and 2023 talks.
- Mars JUG founding year: the document says both 2009 and 2010.
- Vert.x: involved since 2012 or 2013, lead since 2015 or 2016.
- First talk: the document says Devoxx 2006; the current site lists Javapolis 2005.
- The two 2017 talks listed as JUDCon link to RivieraDev.

## To define

- [ ] Goals and audience
- [ ] Bio: first person (decided); tone and length to review
- [ ] Projects: descriptions, links, your role in the earlier ones
- [ ] Speaking: review the list, fill missing titles, add talks not in the nomination
- [ ] Community: how much to say
- [ ] Contact and links: fine for now, revisit later (LinkedIn decided; email and GitHub decided)
- [x] Personal side: dropped (music and Mixcloud, Friends, Respect)
- [ ] Structure: order of sections on the main page
- [x] Language: English only
- [x] Look: warm and personal. Chosen: white background, blue headings, red accents and a red brick wall with white mortar; no flag-like stripes. The Monster Land variant is kept in the scratchpad. Trying a retro arcade theme (a nod to the Wonder Boy series) with an easter egg showing an original pixel hero
- [ ] Technology and hosting

## Proposed goals (not confirmed)

- **Primary:** a visitor understands within 30 seconds who you are, what you work on and how to reach you.
- **Supporting:** credibility through a few significant projects and talks, links out to where your activity lives, low maintenance, works on phones and without JavaScript.
- **Non-goals:** hosting a blog, tracking visitors, a framework or build pipeline.

## Current question

Who should the site serve first?

- a. Technical peers
- b. Conference and event organisers
- c. Anyone looking you up
