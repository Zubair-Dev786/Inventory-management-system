const supabaseUrl = 'https://grlnuqqnrvozyswbuujz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdybG51cXFucnZvenlzd2J1dWp6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyMDg4MDEsImV4cCI6MjExMTc4NDgwMX0.OCTs-DlQlEz3iF7k36yCmVmz13SCZKJO18x7XH7NYMI';


const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

export default supabase;