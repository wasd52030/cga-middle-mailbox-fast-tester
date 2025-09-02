<script lang='ts'>
  import svelteLogo from './assets/svelte.svg';
  import viteLogo from './assets/vite.svg';
  import Counter from './lib/Counter.svelte';
  import dayjs from 'dayjs';
  import KMTYear from './jslib/KMTYear';

  dayjs.extend(KMTYear);

  let name='田所淳平';
  let email='hohui198964@gmail.com';

  async function submitTestMail() {
    let captcha = await (async () => {
      const input = document.querySelector('#htx_captcha');
      if (!input || !input.parentElement) {
        throw new Error('Captcha input or its parent element not found.');
      }
      const link = input.parentElement.querySelector('a')!;

      // console.log(link.href);

      try {
        const res = await fetch(link!.href);
        const captcha_html = await res.text();
        //console.log(captcha_html)

        const parser = new DOMParser();
        const doc = parser.parseFromString(captcha_html, 'text/html');

        const code = [...doc.body.childNodes]
          .filter((node) => node.nodeType === Node.COMMENT_NODE)[0]
          .nodeValue!.trim();

        return code.match(/\b\d{4}\b/)![0];
      } catch (err) {
        console.error(err);
      }
    })();

    // console.log('Captcha code:', captcha);
    // console.log(dayjs().format('KKKKMMDD'));

    (document.querySelector('#htx_name') as HTMLInputElement).value = name;
    (document.querySelector('#htx_tel') as HTMLInputElement).value = '114514';
    (document.querySelector('#htx_email') as HTMLInputElement).value = email;
    (document.querySelector('#htx_subject') as HTMLInputElement).value = `114514-${dayjs().format('KKKKMMDD')}-1919810`;
    (document.querySelector('#htx_context') as HTMLInputElement).value = `なんで春日影やったの？！！\n\n${name}\n${dayjs().format('HH\nmm')}`;
    (document.querySelector('#htx_captcha') as HTMLInputElement).value = captcha!;

    (document.querySelector('.post')!.querySelector('form') as HTMLFormElement).submit();
  }
</script>

<main>
  <a on:click={submitTestMail} class='btn-normalize right' href='#'>
    <div class='btn-back'>
      <div class='more'>FastTest</div>
      <div class='arrow'>
        <img src='/GipOpen/wSite/styles/RWD/images/top-arrow.svg' alt='' />
      </div>
    </div>
  </a>
</main>

<style>
</style>
