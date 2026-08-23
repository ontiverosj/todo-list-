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

  function runSheet(rows) {
    return '<table class="runsheet"><tbody>' + rows.map(function (r) {
      return '<tr><td class="t">' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }

  function seg(time, title, body) {
    return '<div class="seg">' +
      '<div class="segh"><span class="segt">' + esc(time) + '</span> ' + esc(title) + '</div>' +
      body +
    '</div>';
  }

  function renderChapter(ch) {
    var fmt = curriculum.format || { blockMinutes: 25, teachMinutes: 22 };

    var qa = ch.questionsAndAnswers.length
      ? '<details class="qa"><summary>"What about …?" questions in this chapter (' +
          ch.questionsAndAnswers.length + ')</summary>' + list(ch.questionsAndAnswers) + '</details>'
      : '';

    var qaPick = ch.questionsAndAnswers.length
      ? 'Take one of the "What about …?" questions above and work through the guide’s answer together.'
      : 'Take a question the class is actually asking and work through it together.';

    var html =
      '<a class="back" href="#/">← All chapters</a>' +
      '<div class="detail">' +
        '<div class="kicker">' + esc(ch.month) + ' · Chapter ' + ch.number + '</div>' +
        '<h1>' + esc(ch.title) + '</h1>' +
        '<p class="anchor">' + esc(ch.scripture) +
          ' · <a href="' + chapterUrl(ch.slug) + '" target="_blank" rel="noopener">Read the chapter →</a></p>' +

        '<div class="timebox"><strong>You have about 20 minutes.</strong> The quorum or class ' +
          'block is ' + fmt.blockMinutes + ' minutes and includes quorum or class business. Every run sheet ' +
          'below is built for roughly ' + fmt.teachMinutes + ' minutes of teaching — not enough to cover a ' +
          'whole chapter, so don’t try to.</div>' +

        '<div class="card truths"><h3>Eternal truths</h3>' + list(ch.eternalTruths) + '</div>' +
        '<div class="card invites"><h3>Invitations</h3>' + list(ch.invitations) + '</div>' +
        '<div class="card blessings"><h3>Promised blessings</h3>' + list(ch.promisedBlessings) + '</div>' +
        qa +

        '<h2 class="section">The month, Sunday by Sunday</h2>' +

        // ---- fast Sunday ----
        '<div class="sunday">' +
          '<div class="when">Fast Sunday</div>' +
          '<h3>The anchor lesson</h3>' +
          runSheet([
            ['0–2', 'Open with the scripture'],
            ['2–12', 'One or two eternal truths'],
            ['12–18', 'Extend the invitations'],
            ['18–22', 'Promised blessings and testimony']
          ]) +
          seg('0–2 min', 'Open with the scripture',
            '<p>Read <strong>' + esc(ch.scripture) + '</strong> together. One question: what does this ' +
            'have to do with &ldquo;' + esc(ch.title) + '&rdquo;? Take two or three answers and move on — ' +
            'this is a door, not the room.</p>') +
          seg('2–12 min', 'One or two eternal truths',
            '<p>Pick the one or two that matter most for <em>your</em> class. <strong>One truth taught ' +
            'well beats all of them mentioned in passing.</strong> Choose before Sunday; don’t decide ' +
            'in the room. Then ask rather than tell: <em>Where have you seen this be true? What would ' +
            'change this week if you fully believed it?</em></p>') +
          seg('12–18 min', 'Extend the invitations',
            '<p>Read them in the guide’s own words, then each young person picks <strong>one</strong> ' +
            'to work on this month — not all of them. Write them down and keep the list; you come back ' +
            'to it on the last Sunday.</p>') +
          seg('18–22 min', 'Promised blessings and testimony',
            '<p>Read what God actually promises, bear testimony of the Savior — a minute, not five — ' +
            'and end on time.</p>') +
        '</div>' +

        // ---- mid-month ----
        '<div class="sunday">' +
          '<div class="when">Mid-month Sundays</div>' +
          '<h3>Support and application</h3>' +
          '<p>Use the ' + esc(ch.month) + ' issue of the <em>For the Strength of Youth</em> magazine, ' +
            'which carries this chapter&rsquo;s supplemental material. These weeks are for ' +
            '<strong>application</strong>, not new doctrine.</p>' +
          runSheet([
            ['0–3', 'Follow up on the invitations'],
            ['3–18', 'One activity — pick a single option'],
            ['18–22', 'Recommit and testify']
          ]) +
          seg('0–3 min', 'Follow up',
            '<p>&ldquo;How is the invitation you picked going?&rdquo; Expect some to say badly. That is ' +
            'the useful answer — don’t rush past it.</p>') +
          seg('3–18 min', 'Pick one', list([
            'Have a young person teach one of this month’s invitations from their own experience.',
            qaPick,
            'Do the invitation instead of discussing it: service, family history, temple prep, writing a testimony.',
            'Take one article from this month’s magazine and discuss what it asks of you.'
          ]) + '<p class="note">The budget fits <em>one</em> of these, not two.</p>') +
          seg('18–22 min', 'Recommit and testify',
            '<p>Back to the invitation each person chose. What is the next specific step this week? ' +
            'Close briefly.</p>') +
        '</div>' +

        // ---- last Sunday ----
        '<div class="sunday">' +
          '<div class="when">Last Sunday</div>' +
          '<h3>Scripture heroes</h3>' +
          '<p>People in the scriptures who lived this principle — young women study women, young men ' +
            'study men. The question underneath it: <em>Who am I? Who am I becoming?</em></p>' +
          runSheet([
            ['0–3', 'Read the passage'],
            ['3–13', 'Discuss the hero'],
            ['13–19', 'Close the loop on the month'],
            ['19–22', 'Who am I becoming?']
          ]) +
          renderHero('Young Women', ch.heroes.youngWomen) +
          renderHero('Young Men', ch.heroes.youngMen) +
          seg('3–13 min', 'Discuss', list([
            'What did they actually risk?',
            'Which of this month’s invitations were they living?',
            'Where in your life is that same choice sitting in front of you?'
          ])) +
          seg('13–19 min', 'Close the loop',
            '<p>Bring back the invitations chosen on fast Sunday. Ask what happened — honestly, ' +
            'including where it didn’t. This is the payoff for the whole month; protect these ' +
            'six minutes.</p>') +
          '<p class="note">These two figures are suggestions from this guide, not an official ' +
            'assignment. Swap in anyone who fits your class better, and follow the material the ' +
            'Church publishes for that month.</p>' +
        '</div>' +

        // ---- running short ----
        '<h2 class="section">When you run short</h2>' +
        '<div class="card short">' +
          '<p>You will. Some Sundays quorum business eats ten minutes.</p>' +
          '<p><strong>Never cut:</strong> the scripture, the invitation, and your testimony. Those ' +
            'three fit in six minutes and are the lesson if everything else goes.</p>' +
          '<p><strong>Cut first:</strong> the second eternal truth, then the extra discussion ' +
            'questions, then the follow-up activity.</p>' +
          '<p><strong>Do not</strong> solve a time problem by talking faster, or by skipping the moment ' +
            'where they choose an invitation — that choice is the point of the lesson.</p>' +
        '</div>' +

        '<h2 class="section">Before you teach</h2>' +
        '<div class="card">' + list([
          'Read chapter ' + ch.number + ' all the way through, including the "What about …?" answers',
          'Read ' + ch.scripture + ' in context',
          'Check the ' + ch.month + ' For the Strength of Youth magazine',
          'Choose the one or two eternal truths you will actually teach — before Sunday',
          'Decide now what you will drop if you lose five minutes',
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
