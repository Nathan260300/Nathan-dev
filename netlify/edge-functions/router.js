export default async (request) => {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();
    const path = url.pathname;
    const query = url.search;

    if (host === "discord.nathan-dev.cc.cd") {
        return Response.redirect(
        `https://discord.gg/hvK9dhSKQF${query}`,
        302
        );
    }

    if (host === "github.nathan-dev.cc.cd") {
        return Response.redirect(
        `https://github.com/Nathan260300${query}`,
        302
        );
    }

    if (host === "yt.nathan-dev.cc.cd") {
        return Response.redirect(
         `https://youtube.com/@nathan26060${query}`,
          302
        );
    }

    if (
        host === "nathan-dev.cc.cd" ||
        host === "www.nathan-dev.cc.cd" ||
        host === "nathan-devv.netlify.app"
    ) {
        return Response.redirect(
        `https://nathan-the-coder.cc.cd${path}${query}`,
        301
        );
    }

   if (
        host === "fich.nathan-dev.cc.cd"
    ) {
        return Response.redirect(
        `https://fich-team.netlify.app${path}${query}`,
        301
        );
    }

    return new Response("Not Found", { status: 404 });
};