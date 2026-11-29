// Constants
const Constants = () => {
	const url = "http://localhost:3000/services"
	return {
		// base url
		url,
		// other APIs urls
		getAllUsers: `${url}/get-all-users/{records}`,

		// all HTTP verbs
		methods: {
			GET: "GET",
			POST: "POST",
		},
		permissibleUsersToShow: 5,
	}
}

export default Constants
