const repo = 'Blair-Deep-Portfolio';
const isProd = process.env.NODE_ENV === 'production';
export default {output:'export',trailingSlash:true,images:{unoptimized:true},basePath:isProd?'/'+repo:'',assetPrefix:isProd?'/'+repo+'/':undefined};
