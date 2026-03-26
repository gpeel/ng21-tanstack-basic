# DON'T INSTALL ANYTHING

ALL README-00-<something> with '00' in their names describes settings that they have ALREADY BEEN installed on this
WORKSPACE.

It is interesting for you, so you could reuse those settings for your projects and that's why it is described here.

but YOU DON'T HAVE TO INSTALL ANYTHING AGAIN HERE !

## eslint settings

In ng12+ no more migration from tslint to eslint, the project comes with no linter at all, so you just need to add
eslint with:

        ng add @angular-eslint/schematics

## eslint rules

https://github.com/typescript-eslint/typescript-eslint/blob/master/packages/eslint-plugin/docs/rules/member-ordering.md

## usual eslint plugins

to install because missing by default and used but my rules:

         npm i eslint-plugin-jsdoc
         npm i eslint-plugin-import
         npm i eslint-plugin-prefer-arrow

All in one line

         npm i eslint-plugin-prefer-arrow eslint-plugin-import eslint-plugin-jsdoc

## Webstorm

- activate Eslint Automatic config + fix on save option
- and disable tslint !
- Go to Tools -> Actions On Save and check - reformat Code, Optimize Imports, Rearrange Code Run code cleanup and run
  eslint --fix

## strict mode in template is not easy at first

To help start with strict you have to know 2 syntaxes :

So the 2 syntax you will need to solve most typescript syntax errors is:  $any in HTML and the ! or ? in TS like in:

        <input (keyup)="value2=$any($event.target).value" />

https://www.tektutorialshub.com/angular/property-value-does-not-exist-on-type-eventtarget-error-in-angular/
https://www.designcise.com/web/tutorial/how-to-fix-property-does-not-exist-on-type-eventtarget-typescript-error

In TS with NG12+ you are in strictNullCheck mode by default so if a variable is NOT initialized to a type directly, it
fails because the var cannot be of type undefined. To escape this check add the ! like in

        class Pipo {
             myTitle!: string; // will not raise any error even in stricNullCheck mode, obviously myTitle is still undefined
        }

Otherwise ERROR : TS2564: Property 'myTitle' has no initializer and is not definitely assigned in the constructor.
