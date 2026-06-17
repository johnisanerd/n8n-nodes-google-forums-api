import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

/**
 * Build the Apify Actor input from node parameters.
 * Only the real Actor inputs are sent; the Output / Fields parameters shape the
 * data we return, they are not part of the Actor input. Optional fields are only
 * sent when the user provides a value so the Actor keeps its own defaults.
 */
export function buildActorInput(
	context: IExecuteFunctions,
	itemIndex: number,
	defaultInput: Record<string, any>,
): Record<string, any> {
	const input: Record<string, any> = {
		...defaultInput,
		q: context.getNodeParameter('q', itemIndex),
		device: context.getNodeParameter('device', itemIndex),
		safe: context.getNodeParameter('safe', itemIndex),
		max_pages: context.getNodeParameter('max_pages', itemIndex),
	};

	const location = context.getNodeParameter('location', itemIndex, '') as string;
	const gl = context.getNodeParameter('gl', itemIndex, '') as string;
	const hl = context.getNodeParameter('hl', itemIndex, '') as string;

	if (location) input.location = location;
	if (gl) input.gl = gl;
	if (hl) input.hl = hl;

	return input;
}

const resourceProperties: INodeProperties[] = [
	{
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Thread',
				value: 'thread',
			},
		],
		default: 'thread',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['thread'],
			},
		},
		options: [
			{
				name: 'Search',
				value: 'search',
				action: 'Search forum threads',
				description: 'Search forum discussions and return one item per thread',
			},
		],
		default: 'search',
	},
];

const actorProperties: INodeProperties[] = [
	{
		displayName: 'Search Query',
		name: 'q',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. best mechanical keyboard',
		description: 'The query to search forum discussions for',
		displayOptions: { show: { resource: ['thread'], operation: ['search'] } },
	},
	{
		displayName: 'Location',
		name: 'location',
		type: 'string',
		default: '',
		placeholder: 'e.g. United States',
		description: 'Location to run the search from. Optional.',
		displayOptions: { show: { resource: ['thread'], operation: ['search'] } },
	},
	{
		displayName: 'Country Code',
		name: 'gl',
		type: 'string',
		default: '',
		placeholder: 'e.g. us',
		description: 'Two-letter country code the search runs from',
		displayOptions: { show: { resource: ['thread'], operation: ['search'] } },
	},
	{
		displayName: 'Language Code',
		name: 'hl',
		type: 'string',
		default: '',
		placeholder: 'e.g. en',
		description: 'Two-letter language code for the results',
		displayOptions: { show: { resource: ['thread'], operation: ['search'] } },
	},
	{
		displayName: 'Device',
		name: 'device',
		type: 'options',
		options: [
			{ name: 'Desktop', value: 'desktop' },
			{ name: 'Mobile', value: 'mobile' },
			{ name: 'Tablet', value: 'tablet' },
		],
		default: 'desktop',
		description: 'Which device profile to emulate for the search',
		displayOptions: { show: { resource: ['thread'], operation: ['search'] } },
	},
	{
		displayName: 'Safe Search',
		name: 'safe',
		type: 'options',
		options: [
			{ name: 'Active', value: 'active' },
			{ name: 'Off', value: 'off' },
		],
		default: 'off',
		description: 'Whether to filter explicit results',
		displayOptions: { show: { resource: ['thread'], operation: ['search'] } },
	},
	{
		displayName: 'Maximum Pages',
		name: 'max_pages',
		type: 'number',
		default: 1,
		typeOptions: { minValue: 1 },
		description: 'How many result pages to fetch',
		displayOptions: { show: { resource: ['thread'], operation: ['search'] } },
	},
];

const outputProperties: INodeProperties[] = [
	{
		displayName: 'Output',
		name: 'output',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['thread'], operation: ['search'] } },
		options: [
			{
				name: 'Raw',
				value: 'raw',
				description: 'Return every field the API produces for each thread',
			},
			{
				name: 'Selected Fields',
				value: 'selected',
				description: 'Choose exactly which fields to return',
			},
			{
				name: 'Simplified',
				value: 'simplified',
				description: 'Return a compact set of the most useful thread fields',
			},
		],
		default: 'simplified',
		description: 'How much data to return for each thread',
	},
	{
		displayName: 'Fields to Include',
		name: 'fields',
		type: 'multiOptions',
		displayOptions: {
			show: { resource: ['thread'], operation: ['search'], output: ['selected'] },
		},
		options: [
			{ name: 'About Page Link', value: 'about_page_link' },
			{ name: 'About This Result', value: 'about_this_result' },
			{ name: 'Displayed Meta', value: 'displayed_meta' },
			{ name: 'Link', value: 'link' },
			{ name: 'Position', value: 'position' },
			{ name: 'Read More Link', value: 'read_more_link' },
			{ name: 'Redirect Link', value: 'redirect_link' },
			{ name: 'Snippet', value: 'snippet' },
			{ name: 'Snippet Highlighted Words', value: 'snippet_highlighted_words' },
			{ name: 'Source', value: 'source' },
			{ name: 'Title', value: 'title' },
		],
		default: ['position', 'title', 'source', 'link', 'snippet'],
		description: 'Which fields to return when Output is set to Selected Fields',
	},
];

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const properties: INodeProperties[] = [
	...resourceProperties,
	...actorProperties,
	...outputProperties,
	...authenticationProperties,
];
