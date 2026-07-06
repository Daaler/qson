# QSON utilities for React

See [@qson/js](https://www.npmjs.com/package/@qson/js) for what QSON is.

Other packages in the QSON ecosystem:

- [@qson/axios](https://www.npmjs.com/package/@qson/axios) - axios integration
- [@qson/express](https://www.npmjs.com/package/@qson/express) - Express.js integration

Package provides one react element `Link` and two hooks `useNavigation` and `useLocation`. They are extended versions of their counterparts from `react-router` npm package with support for QSON.

## API

```js
import { Link, useNavigation, useLocation, createNavigationUtils } from "@qson/react";
```

### Components

#### `Link`

Element that can be used exactly as `Link` from react-router npm package. It also has additional property `query` which is an object that is serialized into QSON query string. Internally it uses createQueryString from [@qson/js](https://www.npmjs.com/package/@qson/js) package. "query" can alternatively be given as a part of `to` prop if you make it partial `Path` object. It is up to you which way you provide the query object.

```tsx
<Link to="/some/path" query={{ _id: "123" }}/>

<Link
	to={{
		pathname: "/some/path",
		query: { _id:"123" },
		hash: "#hash",
	}}
/>
```

##### Props

###### `to`

Can be a string or a partial [`Path`](https://api.reactrouter.com/v8/interfaces/react-router.Path.html) with additional field `query` which is serialized to QSON and replaces `search` (which is also supported):

```tsx
<Link to="/some/path" />

<Link
	to={{
		pathname: "/some/path",
		search: "?query=string", // Use this OR query field. query overrides search if both are present.
		query: { _id:"123" },
		hash: "#hash",
	}}
/>
```

##### `query`

Object that is serialized to QSON. This overrides `search` and `query` in `to` if it is given as partial path:

```tsx
<Link to="/some/path" query={{ _id: "123" }}/>
```

#### `useNavigation()`

Returns the current [`Navigation`](https://api.reactrouter.com/v8/interfaces/react-router.Path.html) with additional field `query` that contains parsed query object if current query string is QSON encoded.

React hook that returns a function that works exactly like the function returned from `useNaviagation()` hook from react-router npm package. It has added functionality for passing query object that is serialized into QSON query string.

```tsx
function SomeComponent() {
	let navigation = useNavigation(); // @qson/react
	navigation.query;
	// etc.
}
```

#### `useNavigate()`

Returns a [function](https://api.reactrouter.com/v8/functions/react-router.useNavigate.html) with additional option `query` that can be a qson query object.

```tsx
let navigate = useNavigate(); // @qson/react
navigate("/some/route", { query: { _id: "123" } });
```

If navigation path is given as [`To`](https://api.reactrouter.com/v8/types/react-router.To.html) object, it also has additional optional field `query`. Place your query object either there or into options object.

#### `createNavigationUtils([options])`

- options\<QSONOptions>
	- isQSON\<`(key:string) => boolean`> A callback that gets query key as an argument and returns boolean. True for QSON fields. False for raw string fields. This applies only to query (root level) fields. (default: all fields are considered QSON).
	- reviver\<function> A json api style reviver function. It is run for each QSON field in query (root) object but not for the query object itself.
	- replacer\<function> A json api style replacer function. It is run for each QSON field in query (root) object but not for the query object itself.
	- canonical\<boolean> Sort object and query string keys. (default: true)
	- maxDepth\<number> Maximum nesting depth. Error is thrown if exceeded. (default: 10)
* returns\<object>

Returns object that contains `Link` react component, `useNavigation` and `useNavigate` hooks that all have persistent shared configuration (options that was given to `createNavigationUtils`). 
