/* FSY Sunday Lessons — tiny hash-routed viewer over window.FSY_DATA. */
(function () {
  'use strict';

  var DATA = window.FSY_DATA;
  var chapters = DATA.chapters;
  var curriculum = DATA.curriculum;
  var app = document.getElementById('app');

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function chapterUrl(slug) {
    return 'https://www.churchofjesuschrist.org/study/manual/for-the-strength-of-youth/' +
      slug + '?lang=eng';
  }

  function list(items) {
    return '<ul>' + items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
  }

  /** Chapter whose month matches today, if the curriculum has started. */
  function currentChapter() {
    var now = new Date();
    var key = now.toLocaleString('en-US', { month: 'long', year: 'numeric' });
    for (var i = 0; i < chapters.length; i++) {
      if (chapters[i].month === key) return chapters[i];
    }
    return null;
  }

  function renderIndex() {
    var current = currentChapter();
    var html = '';

    if (current) {
      html +=
        '<div class="now">' +
          '<div class="label">This month</div>' +
          '<h2><a href="#/' + esc(current.slug) + '">Chapter ' + current.number + ' — ' +
            esc(current.title) + '</a></h2>' +
          '<div class="ref">' + esc(current.scripture) + '</div>' +
        '</div>';
    } else {
      html +=
        '<div class="now">' +
          '<div class="label">Curriculum</div>' +
          '<h2>Twelve chapters, one per month</h2>' +
          '<div class="ref">Beginning Sunday, September 6, 2026.</div>' +
        '</div>';
    }

    html += '<h2 class="section">All chapters</h2><ol class="chapters">';
    chapters.forEach(function (c) {
      var isNow = current && c.number === current.number;
      html +=
        '<li><a class="chapter" href="#/' + esc(c.slug) + '"' +
          (isNow ? ' aria-current="true"' : '') + '>' +
          '<span class="num">' + c.number + '</span>' +
          '<span class="body">' +
            '<span class="title">' + esc(c.title) + '</span>' +
            '<span class="meta">' + esc(c.month) + ' · ' + esc(c.scripture) + '</span>' +
          '</span>' +
        '</a></li>';
    });
    html += '</ol>';

    app.innerHTML = html;
    document.title = 'FSY Sunday Lessons';
    window.scrollTo(0, 0);
  }

  function renderHero(role, hero) {
    return '<div class="hero">' +
      '<h4>' + esc(role) + ' — ' + esc(hero.name) + '</h4>' +
      '<div class="ref">' + esc(hero.reference) + '</div>' +
      '<p>' + esc(hero.why) + '</p>' +
    '</div>';
  }

  function renderChapter(ch) {
    var qa = ch.questionsAndAnswers.length
      ? '<details class="qa"><summary>"What about …?" questions in this chapter (' +
          ch.questionsAndAnswers.length + ')</summary>' + list(ch.questionsAndAnswers) + '</details>'
      : '';

    var html =
      '<a class="back" href="#/">← All chapters</a>' +
      '<div class="detail">' +
        '<div class="kicker">' + esc(ch.month) + ' · Chapter ' + ch.number + '</div>' +
        '<h1>' + esc(ch.title) + '</h1>' +
        '<p class="anchor">' + esc(ch.scripture) +
          ' · <a href="' + chapterUrl(ch.slug) + '" target="_blank" rel="noopener">Read the chapter →</a></p>' +

        '<div class="card truths"><h3>Eternal truths</h3>' + list(ch.eternalTruths) + '</div>' +
        '<div class="card invites"><h3>Invitations</h3>' + list(ch.invitations) + '</div>' +
        '<div class="card blessings"><h3>Promised blessings</h3>' + list(ch.promisedBlessings) + '</div>' +
        qa +

        '<h2 class="section">The month, Sunday by Sunday</h2>' +

        '<div class="sunday">' +
          '<div class="when">Fast Sunday</div>' +
          '<h3>The anchor lesson</h3>' +
          '<p>Introduce the chapter. Read <strong>' + esc(ch.scripture) + '</strong>, teach the ' +
            'eternal truths as questions rather than statements, then read the invitations in the ' +
            'guide&rsquo;s own words and have each young person choose <strong>one</strong> to work ' +
            'on this month. Write them down — you come back to them on the last Sunday. Close by ' +
            'naming the promised blessings and bearing testimony of the Savior.</p>' +
        '</div>' +

        '<div class="sunday">' +
          '<div class="when">Mid-month Sundays</div>' +
          '<h3>Support and application</h3>' +
          '<p>Use the ' + esc(ch.month) + ' issue of the <em>For the Strength of Youth</em> magazine, ' +
            'which carries this chapter&rsquo;s supplemental material. These weeks are for ' +
            '<strong>application</strong>, not new doctrine: let a young person teach an invitation ' +
            'from their own experience, work through one of the &ldquo;What about …?&rdquo; questions ' +
            'together, actually do the invitation, and follow up honestly on how it is going.</p>' +
        '</div>' +

        '<div class="sunday">' +
          '<div class="when">Last Sunday</div>' +
          '<h3>Scripture heroes</h3>' +
          '<p>Study people in the scriptures who lived this principle — young women study women, ' +
            'young men study men. The question underneath it: <em>Who am I? Who am I becoming?</em></p>' +
          renderHero('Young Women', ch.heroes.youngWomen) +
          renderHero('Young Men', ch.heroes.youngMen) +
          '<p class="note">These two figures are suggestions from this guide, not an official ' +
            'assignment. Swap in anyone who fits your class better, and follow the material the ' +
            'Church publishes for that month.</p>' +
        '</div>' +

        '<h2 class="section">Before you teach</h2>' +
        '<div class="card">' + list([
          'Read chapter ' + ch.number + ' all the way through, including the "What about …?" answers',
          'Read ' + ch.scripture + ' in context',
          'Check the ' + ch.month + ' For the Strength of Youth magazine',
          'Decide which one or two eternal truths matter most for your class this month',
          'Counsel with the quorum or class presidency — they lead, you support',
          'Prepare one question you genuinely do not know the answer to',
          'Know who in the room is having a hard month'
        ]) + '</div>' +
      '</div>';

    app.innerHTML = html;
    document.title = 'Chapter ' + ch.number + ': ' + ch.title + ' — FSY Sunday Lessons';
    window.scrollTo(0, 0);
  }

  function route() {
    var slug = (location.hash || '').replace(/^#\/?/, '');
    if (!slug) return renderIndex();
    for (var i = 0; i < chapters.length; i++) {
      if (chapters[i].slug === slug) return renderChapter(chapters[i]);
    }
    renderIndex();
  }

  window.addEventListener('hashchange', route);
  route();
})();
