# Run after a Jekyll build: bundle exec ruby scripts/check_site.rb
require 'json'
require 'nokogiri'
require 'uri'

def check(condition, message)
  raise message unless condition
end

root = File.expand_path('../_site', __dir__)
html = Nokogiri::HTML(File.read(File.join(root, 'index.html')))
canonical = 'https://yoonsu0816.github.io/'
check(html.at_css('link[rel="canonical"]')['href'] == canonical, 'Incorrect canonical URL')
check(html.at_css('title').text.include?('Human-AI Interaction'), 'Missing descriptive title')
check(html.at_css('meta[name="description"]')['content'].include?('KAIST'), 'Missing description')
check(html.at_css('meta[property="og:url"]')['content'] == canonical, 'Incorrect sharing URL')
check(html.at_css('meta[property="og:image"]')['content'].start_with?(canonical), 'Sharing image must be absolute')
check(html.css('h1').size == 1, 'Expected one page heading')
check(html.css('[role="main"]').size == 1, 'Expected main landmark')
check(html.css('.site-brand').size == 1, 'Missing header brand')
check(html.css('a[href=""]').empty?, 'Empty link destination')
check(html.css('.bibliography > h3').empty?, 'Headings must not be list children')
html.css('.site-menu a[href^="#"]').each do |link|
  check(html.at_css(link['href']), "Missing navigation target: #{link['href']}")
end
html.css('img').each do |image|
  check(!image['alt'].to_s.empty?, "Missing image alt: #{image['src']}")
  next if image['src'].start_with?('http')
  check(File.file?(File.join(root, image['src'].sub(%r{\A/}, ''))), "Missing image: #{image['src']}")
end

graph = JSON.parse(html.at_css('script[type="application/ld+json"]').text).fetch('@graph')
person = graph.find { |node| node['@type'] == 'Person' }
check(person['name'] == 'Yoonsu Kim', 'Incorrect profile identity')
papers = graph.find { |node| node['@type'] == 'ItemList' }
check(papers['numberOfItems'] == html.css('.bibliography li[id]').size, 'Paper counts do not match')
papers['itemListElement'].each do |entry|
  paper = entry.fetch('item')
  id = paper.fetch('@id').split('#').last
  element = html.at_css("[id='#{id}']")
  check(element, "Missing paper anchor: #{id}")
  check(element.at_css('.title').text.strip == paper['headline'], 'Paper title differs from visible text')
  check(paper['url'].start_with?('https://'), 'Paper URL must be absolute HTTPS')
  check(paper['author'].any? { |author| author['@id'] == person['@id'] }, 'Missing profile author association')
  check(paper['author'].all? { |author| !author['name'].empty? && !author['name'].include?('<') }, 'Invalid author name')
end

sitemap = Nokogiri::XML(File.read(File.join(root, 'sitemap.xml'))) { |config| config.strict }
check(sitemap.at_xpath('//*[local-name()="loc"]').text == canonical, 'Incorrect sitemap URL')
robots = File.read(File.join(root, 'robots.txt'))
check(robots.include?("Sitemap: #{canonical}sitemap.xml"), 'Sitemap missing from robots.txt')
check(!robots.match?(/^Disallow:\s*\/\s*$/), 'Crawling blocked')
puts "PASS: metadata, profile, #{papers['numberOfItems']} papers, assets, navigation, sitemap, and robots.txt"
