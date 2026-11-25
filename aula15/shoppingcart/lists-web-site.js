//const token = "abcd"
const token = "3fa85f64-5717-4562-b3fc-2c963f66afa6"


export function webSiteFunction(services) {
    async function home(request, response) {
        response.render("home")
    }

    async function getLists(request, response) {
        const user = await services.getUser(token)
        const lists = await services.getLists(user.id)
        response.render("lists", { lists })

    }

    async function getList(request, response) {
        const user = await services.getUser(token)
        const list = await services.getList(user.id, request.params.listId)
        response.render("list-details", { list })
    }

    function createListView(req, resp) {
        resp.render("create-list")
    }

    async function createList(req, resp) {
        const user = await services.getUser(token)
        const list = await services.createList(user.id, req.body.name)
        console.log("Create Lists", list)
        
        resp.status(303).set("location", `/lists/${list.id}`)
        resp.end()
    }

    return {
        getLists,
        getList,
        home,
        createListView,
        createList
    }

}



